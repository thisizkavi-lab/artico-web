// Home's copy and recommendation choices are separate from authored lesson content.
import { estimate, pad } from './planner/schedule.js'

const locales = ['en', 'ja', 'ne', 'zh', 'ko']
const copy = {
  explore: ['Explore courses', 'コースを見る', 'पाठ्यक्रम हेर्नुहोस्', '浏览课程', '코스 둘러보기'],
  toolkit: ['Study tools', '学習ツール', 'सिकाइका साधन', '学习工具', '학습 도구'],
  planDone: ['You’ve covered all the lessons in your plan.', 'プランのレッスンはすべて完了しました。', 'योजनाका सबै पाठ पूरा भए।', '学习计划中的课程已全部完成。', '계획에 있던 수업을 모두 마쳤어요.'],
  noSession: ['No study session scheduled.', '学習の予定はありません。', 'पढ्ने समय तोकिएको छैन।', '还没有安排学习时间。', '예정된 학습 일정이 없어요.'],
  plannedLesson: ['Today’s planned lesson', '今日の予定レッスン', 'आजका लागि तोकिएको पाठ', '今天的计划课程', '오늘 계획한 수업'],
  sayOne: ['Say a phrase aloud', 'ひとこと声に出す', 'एउटा वाक्यांश बोल्नुहोस्', '开口说一句', '한 문장 소리 내어 말하기'],
  wordRound: ['Revisit your vocabulary', '言葉をおさらいする', 'शब्दावली दोहोर्‍याउनुहोस्', '温习一下词汇', '어휘 다시 보기'],
  topics: ['Browse by topic', 'テーマ別に探す', 'विषयअनुसार हेर्नुहोस्', '按主题查找', '주제별로 둘러보기'],
}

export const homeCopy = (language) => {
  const index = Math.max(0, locales.indexOf(language))
  return Object.fromEntries(Object.entries(copy).map(([key, values]) => [key, values[index]]))
}

const socialRoute = activity => activity?.route.page === 'lesson'
const socialPractice = id => '#/lesson/' + pad(id) + '/practice'
const socialStudy = id => '#/lesson/' + pad(id) + '/study'
export const vocabularyHref = '#/lesson/146/study'

// Scroll bookmarks tell us lessons were opened, not how recently they were
// visited or whether they're complete. Give the last actual Practice bookmark
// precedence, identify the other links as previously opened, and never repeat
// the featured lesson under a different mode.
export function previouslyOpened(learning, describe, featured, suggestedHref) {
  const paths = [learning.lastPractice, ...Object.keys(learning.positions ?? {}).reverse()]
  const seen = new Set([featured?.key])
  const previous = []
  for (const path of paths) {
    const item = describe(path)
    if (!item?.key || item.href === suggestedHref || seen.has(item.key)) continue
    seen.add(item.key)
    previous.push(item)
    if (previous.length === 3) break
  }
  return previous
}

export function currentHomePlan(plan, today) {
  if (!plan) return null
  const { events: [upcoming], topics: [lesson] } = estimate(plan, today)
  return { upcoming, lesson, isToday: upcoming?.key === today }
}

export function homeStudyAction({ due, plan, featured, practicedLesson }) {
  if (due.length) return { kind: 'review', href: '#/progress?review', count: due.length }
  if (plan?.isToday && plan.lesson && (!socialRoute(featured) || featured.route.lessonNumber !== plan.lesson)) {
    return { kind: 'plan', lesson: plan.lesson, href: socialStudy(plan.lesson) }
  }
  if (socialRoute(featured)) {
    const { lessonNumber, view } = featured.route
    return view === 'practice'
      ? { kind: 'vocabulary', href: vocabularyHref }
      : { kind: 'practice', lesson: lessonNumber, href: socialPractice(lessonNumber) }
  }
  const lesson = Number.isInteger(practicedLesson) && practicedLesson >= 1 && practicedLesson <= 145 ? practicedLesson : 1
  return { kind: 'practice', lesson, href: socialPractice(lesson) }
}

export function activityKey(route) {
  if (route.page === 'lesson' || route.page === 'foundation') return route.page + ':' + route.id
  if (route.page === 'vocabulary') return 'vocabulary:' + (route.topic || 'index')
  if (route.page === 'other-half') return 'other-half:' + (route.chapter || route.section || 'index')
  if (route.page === 'application') return 'application:' + route.id + ':' +
    [route.exam, route.area, route.stage, route.section, route.collection, route.lesson, route.task, route.text, route.unit].filter(Boolean).join(':')
  return ''
}
