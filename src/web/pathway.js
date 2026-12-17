export const learningStages = [
  {
    id: 'orientation',
    title: 'Orientation',
    ja: 'はじめに',
    tone: 'lilac',
    description: "Understand how you'll learn.",
    support: '学ぶ理由と、articoの進め方を知る。',
    topics: ['Your reason to learn', 'How Study & Practice work'],
    lessonIds: ['orientation', 'how-it-works'],
    count: '2 lessons',
    overview: '/courses?orientation',
    start: '/foundation/orientation/study',
    action: 'Explore orientation',
  },
  {
    id: 'foundation',
    title: 'Level Zero',
    ja: 'レベルゼロ',
    tone: 'yellow',
    description: 'Get a feel for the sounds.',
    support: '文字を知り、耳で聞き、口を動かす。',
    topics: ['The alphabet · writing', 'Sounds · tongue twisters'],
    lessonIds: ['letters', 'write', 'sounds', 'tongue-intro'],
    count: '4 lessons',
    overview: '/courses?foundation',
    start: '/foundation/letters/study',
    action: 'Explore Level Zero',
  },
  {
    id: 'social',
    title: 'Social Fluency',
    ja: '日常のやりとり',
    tone: 'green',
    description: 'Bring it into a conversation.',
    support: '場面を学び、声にして、自分の言葉で試す。',
    topics: ['Everyday conversations', 'Study · shadowing · scenarios'],
    lessonIds: [],
    count: '145 chapters',
    overview: '/courses?social',
    start: '/lesson/01/study',
    action: 'Explore conversations',
  },
]

export function getLearningStage(path) {
  if (/^\/lesson\//.test(path ?? '')) return learningStages[2]
  const id = path?.match(/^\/foundation\/([^/?]+)/)?.[1]
  return learningStages.find((stage) => stage.lessonIds.includes(id === 'lr' ? 'tongue-intro' : id))
}

export function getFoundationNavigation(id, { continueToSocial = false } = {}) {
  const stage = getLearningStage(`/foundation/${id}/study`)
  if (!stage) return null
  const steps = learningStages.flatMap((item) => item.lessonIds)
  const position = steps.indexOf(id)
  return {
    stage,
    index: stage.lessonIds.indexOf(id),
    previous: position > 0 ? `/foundation/${steps[position - 1]}/study` : '/home',
    next:
      position < steps.length - 1
        ? `/foundation/${steps[position + 1]}/study`
        : continueToSocial
          ? learningStages[2].start
          : null,
  }
}

export function getLessonNavigation({ page, id }, { continueToSocial = false } = {}) {
  if (page === 'foundation') {
    const navigation = getFoundationNavigation(id, { continueToSocial })
    if (!navigation) return null
    return {
      previous: navigation.previous,
      next: navigation.next,
      practice: `/foundation/${id}/practice`,
    }
  }
  if (page !== 'lesson' || !/^\d{1,3}$/.test(String(id ?? ''))) return null
  const chapter = Number(id)
  if (!Number.isInteger(chapter) || chapter < 1 || chapter > 145) return null
  const chapterPath = (number) => `/lesson/${number < 10 ? String(number).padStart(2, '0') : String(number)}/study`
  const foundationIds = learningStages.flatMap((stage) => stage.lessonIds)
  return {
    previous: chapter === 1
      ? (continueToSocial ? `/foundation/${foundationIds.at(-1)}/study` : '/courses?social')
      : chapterPath(chapter - 1),
    next: chapter === 145 ? '/lesson/146/study' : chapterPath(chapter + 1),
    practice: `/lesson/${chapter < 10 ? String(chapter).padStart(2, '0') : String(chapter)}/practice`,
  }
}
