// Application is goal-led: learners choose what they want to accomplish in
// English. These are original starter exercises, not official exam questions.
export const applicationTracks = [
  {
    id:'tests', group:'work', icon:'school', en:'English Tests', ja:'英語試験',
    enSummary:'Prepare for IELTS or TOEIC with guided practice and timed tests.',
    jaSummary:'技能別の練習と時間を計る模試で、IELTS・TOEICに備えます。',
    tasks:[
      { en:'Speak about a familiar place', ja:'身近な場所を説明する',
        kind:'speaking',
        promptEn:'Choose a place you know well. Explain where it is, what you do there, and why it matters to you. Speak for about one minute.',
        promptJa:'よく知っている場所を一つ選びます。場所、そこで何をするか、好きな理由を約1分で話しましょう。',
        example:'One place I enjoy visiting is ... I go there because ...',
        checkpointsEn:['Name the place.','Describe one detail.','Give a reason.'],
        checkpointsJa:['場所を伝える。','具体的な特徴を一つ話す。','理由を一つ添える。'] },
      { en:'Write a short opinion', ja:'短い意見文を書く',
        kind:'writing',
        promptEn:'Write 120–180 words: Is it better to study alone or with other people? Explain your choice and give an example.',
        promptJa:'120〜180語で書きましょう。一人で勉強する方がよいか、誰かと勉強する方がよいか。理由と例を添えます。',
        example:'I prefer studying ... because ... For example, ...',
        checkpointsEn:['State your position.','Support it with a reason.','Give a concrete example.'],
        checkpointsJa:['自分の立場を書く。','理由を述べる。','具体例を挙げる。'] },
    ],
  },
  {
    id:'business', group:'work', icon:'briefcase', en:'Business English', ja:'ビジネス英語',
    enSummary:'Write clear emails, lead meetings, and navigate workplace discussions with confidence.',
    jaSummary:'伝わるメールの作成、会議の進行、職場でのやりとりを自信を持ってこなします。',
    tasks:[], // Dedicated Business English course preview while full curriculum is built.
  },
  {
    id:'interviews', group:'work', icon:'briefcase', en:'Interviews', ja:'面接',
    enSummary:'Write a résumé and rehearse answers from your own experience.',
    jaSummary:'レジュメを書き、自分の経験を面接で伝える練習をします。',
    tasks:[], // Routed to the dedicated eight-stage JobsCourse.
  },
  {
    id:'academic', group:'work', icon:'school', en:'Academic & Research Writing', ja:'学術・研究ライティング',
    enSummary:'Use sources and findings to draft and revise a research paper.',
    jaSummary:'文献と研究結果をもとに論文の草稿を書き、推敲します。',
    tasks:[], // Routed to the dedicated 10-part, 32-lesson AcademicCourse writing laboratory.
  },
  {
    id:'presentations', group:'work', icon:'presentation', en:'Presentations & Public Speaking', ja:'発表・人前で話す',
    enSummary:'Shape a talk, explain evidence, and answer audience questions.',
    jaSummary:'発表を組み立て、根拠を示し、聴き手の質問に答えます。',
    tasks:[], // Routed to the dedicated research-informed 18-lesson PresentationCourse.
  },
  {
    id:'reading', group:'expression', icon:'book', en:'Reading & Understanding', ja:'読解・理解',
    enSummary:'Read picture books, everyday documents, and literary classics.',
    jaSummary:'絵本、暮らしの中の文書、文学作品を読み解きます。',
    tasks:[], // Routed to the dedicated ReadingCourse; old generic drills have been replaced.
  },
  {
    id:'writing', group:'expression', icon:'pencil', en:'Writing', ja:'ライティング',
    enSummary:'Explore a prompt, develop a story, or revise your own draft.',
    jaSummary:'テーマを選んで書き、物語を練り、自分の文章を推敲します。',
    tasks:[], // Routed to the redesigned four-pillar WritingStudio.
  },
  {
    id:'ideas', group:'expression', icon:'lightbulb', en:'Ideas & Expression', ja:'アイデア・表現',
    enSummary:'Build an argument and practise explaining your thinking aloud.',
    jaSummary:'自分の考えを組み立て、声に出して伝える練習をします。',
    tasks:[], // Routed to the redesigned 10-part IdeasCourse + Part XI Ideas Laboratory. Legacy saved drafts preserved.

  },
]
export const applicationIds=applicationTracks.map(track=>track.id)
export const releasedApplicationIds = ['tests']
export function isApplicationTrackReleased(id){return id === 'tests'}
export function isLocalDevHost(loc = typeof window !== 'undefined' ? window.location : null) {
  if (import.meta.env?.MODE === 'ios') return false
  const host = String(loc?.hostname || '').toLowerCase()
  return host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || host === '::1' || host.endsWith('.local')
}
export function canOpenApplicationTrack(id, { isAdmin = false } = {}) {
  return isApplicationTrackReleased(id) || Boolean(isAdmin) || isLocalDevHost()
}
export const applicationArtworkPath = id => 'assets/application/' + id + '.webp'
export function applicationTrack(id){return applicationTracks.find(track=>track.id===id)??null}
export const applicationResponseKey=(trackId, taskIndex)=>'application-'+trackId+'-'+taskIndex
