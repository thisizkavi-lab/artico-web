import { TONGUE_TWISTERS_DONE_KEY } from './learning.js'
import { socialChapterTitle } from './social-fluency/navigationLabels.js'
import { learnerStorage } from './account/learnerStorage.js'

export const LEVEL_ZERO_COMPLETED_ROUTE = '/courses?completed=level-zero'
const SOCIAL_STORE_KEY = 'artico-web-en:v5'
const TOTAL_SOCIAL_CHAPTERS = 145

const padChapter = (num) => (num < 10 ? String(num).padStart(2, '0') : String(num))

const TONGUE_BUTTON_COPY = {
  en: {
    label: 'Mark as complete',
    completedLabel: 'Completed',
    celebratingLabel: 'Level Zero complete!',
    backToLearnLabel: 'Go to Learn',
    nextKicker: 'Level Zero',
  },
  ja: {
    label: '完了にする',
    completedLabel: '完了済み',
    celebratingLabel: 'レベルゼロ完了！',
    backToLearnLabel: 'コース一覧へ',
    nextKicker: 'レベルゼロ',
  },
  zh: {
    label: '标记为完成',
    completedLabel: '已完成',
    celebratingLabel: 'Level Zero 已完成！',
    backToLearnLabel: '前往课程',
    nextKicker: 'Level Zero',
  },
  ko: {
    label: '완료로 표시',
    completedLabel: '완료함',
    celebratingLabel: 'Level Zero 완료!',
    backToLearnLabel: '학습으로 이동',
    nextKicker: 'Level Zero',
  },
  ne: {
    label: 'पूरा भएको चिन्ह लगाउनुहोस्',
    completedLabel: 'पूरा भयो',
    celebratingLabel: 'Level Zero पूरा भयो!',
    backToLearnLabel: 'कोर्समा जानुहोस्',
    nextKicker: 'Level Zero',
  },
}

const DONE_BADGE_COPY = {
  en: 'Completed',
  ja: '完了済み',
  zh: '已完成',
  ko: '완료함',
  ne: 'पूरा भयो',
}

export function tongueCompletionCopy(language) {
  return TONGUE_BUTTON_COPY[language] ?? TONGUE_BUTTON_COPY.en
}

export function levelZeroDoneBadge(language) {
  return DONE_BADGE_COPY[language] ?? DONE_BADGE_COPY.en
}

export function readSocialStoreSnapshot(storage = typeof window !== 'undefined' ? learnerStorage(window.localStorage) : null) {
  if (!storage) return null
  try {
    const raw = storage.getItem(SOCIAL_STORE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : null
  } catch {
    return null
  }
}

function parseSocialChapterFromPath(path) {
  if (typeof path !== 'string') return null
  const match = /^\/lesson\/(\d{1,3})\//.exec(path)
  if (!match) return null
  const num = Number(match[1])
  return Number.isInteger(num) && num >= 1 && num <= TOTAL_SOCIAL_CHAPTERS ? num : null
}

/**
 * Determine a learner's actual Social Fluency progress from both shared learning state
 * and Social Fluency's own store so the post-Level-Zero Learn prompt stays truly conditional.
 */
export function socialResumeState(learning, socialStore = null) {
  const practicedSet = new Set(
    Array.isArray(socialStore?.practicedLessons)
      ? socialStore.practicedLessons.filter((n) => Number.isInteger(n) && n >= 1 && n <= TOTAL_SOCIAL_CHAPTERS)
      : [],
  )
  const visitedSet = new Set(
    Array.isArray(socialStore?.visitedLessons)
      ? socialStore.visitedLessons.filter((n) => Number.isInteger(n) && n >= 1 && n <= TOTAL_SOCIAL_CHAPTERS)
      : [],
  )

  for (const path of Object.keys(learning?.positions ?? {})) {
    const num = parseSocialChapterFromPath(path)
    if (num) visitedSet.add(num)
  }

  const fromLast = parseSocialChapterFromPath(learning?.last)
  const fromLastPractice = parseSocialChapterFromPath(learning?.lastPractice)
  const fromStoreLast =
    Number.isInteger(socialStore?.lastLesson) &&
    socialStore.lastLesson >= 1 &&
    socialStore.lastLesson <= TOTAL_SOCIAL_CHAPTERS
      ? socialStore.lastLesson
      : null

  if (fromLast) visitedSet.add(fromLast)
  if (fromLastPractice) practicedSet.add(fromLastPractice)
  if (fromStoreLast) visitedSet.add(fromStoreLast)

  const hasAnySocial = visitedSet.size > 0 || practicedSet.size > 0
  if (!hasAnySocial) {
    return { status: 'not-started', lessonNumber: 1, href: '#/lesson/01/study' }
  }

  if (practicedSet.size >= TOTAL_SOCIAL_CHAPTERS) {
    return { status: 'completed', lessonNumber: TOTAL_SOCIAL_CHAPTERS, href: '#/courses?application' }
  }

  const resumeChapter =
    fromLast ??
    fromStoreLast ??
    fromLastPractice ??
    Math.max(...visitedSet, ...practicedSet)

  return {
    status: 'in-progress',
    lessonNumber: resumeChapter,
    href: `#/lesson/${padChapter(resumeChapter)}/study`,
  }
}

const PROMPT_TEMPLATES = {
  en: {
    badge: 'Level Zero complete',
    startTitle: 'Ready to continue to Social Fluency?',
    startBody: 'You finished letters, sounds, and tongue twisters. Start everyday conversations now, or pick any course below.',
    startPrimary: 'Continue to Social Fluency',
    resumeTitle: 'Continue Social Fluency?',
    resumeBody: (num, title) => `Pick up where you left off in Chapter ${num} · ${title}, or pick another course below.`,
    resumePrimary: (num) => `Continue Chapter ${num}`,
    doneTitle: 'Level Zero marked complete',
    doneBody: 'You have already completed Social Fluency. Explore Application courses or revisit any track below.',
    donePrimary: 'Explore Application',
    dismiss: 'Not now',
  },
  ja: {
    badge: 'レベルゼロ完了',
    startTitle: '日常会話（Social Fluency）に進みますか？',
    startBody: '文字・発音・早口言葉をやり切りました。このまま日常会話に進むことも、下から別のコースを選ぶこともできます。',
    startPrimary: '日常会話へ進む',
    resumeTitle: '日常会話の続きに戻りますか？',
    resumeBody: (num, title) => `途中のチャプター ${num} · ${title} から再開するか、下から別のコースを選べます。`,
    resumePrimary: (num) => `チャプター ${num} を続ける`,
    doneTitle: 'レベルゼロを完了にしました',
    doneBody: '日常会話はすでに完了しています。実践コースへ進むか、下からコースを選べます。',
    donePrimary: '実践コースを見る',
    dismiss: 'あとで',
  },
  zh: {
    badge: 'Level Zero 已完成',
    startTitle: '准备好继续学习日常会话了吗？',
    startBody: '你已经完成字母、发音和绕口令。现在就可以开始日常会话，或在下方任选课程。',
    startPrimary: '继续前往日常会话',
    resumeTitle: '要继续学习日常会话吗？',
    resumeBody: (num, title) => `从第 ${num} 章 · ${title} 继续，或在下方选择其他课程。`,
    resumePrimary: (num) => `继续第 ${num} 章`,
    doneTitle: '已将 Level Zero 标记为完成',
    doneBody: '你已经完成了日常会话。可以前往实战应用，或在下方浏览其他课程。',
    donePrimary: '探索实战应用',
    dismiss: '暂时不用',
  },
  ko: {
    badge: 'Level Zero 완료',
    startTitle: '일상 회화(Social Fluency)로 이어갈까요?',
    startBody: '알파벳, 발음, 혀 꼬이는 문장을 모두 마쳤어요. 바로 일상 회화를 시작하거나 아래에서 원하는 코스를 고를 수 있어요.',
    startPrimary: '일상 회화로 이어가기',
    resumeTitle: '일상 회화를 계속 이어갈까요?',
    resumeBody: (num, title) => `하던 곳(챕터 ${num} · ${title})에서 이어가거나 아래에서 다른 코스를 선택할 수 있어요.`,
    resumePrimary: (num) => `챕터 ${num} 이어가기`,
    doneTitle: 'Level Zero를 완료로 표시했어요',
    doneBody: '일상 회화는 이미 마쳤어요. 실전 코스를 둘러보거나 아래에서 원하는 트랙을 선택해 보세요.',
    donePrimary: '실전 코스 둘러보기',
    dismiss: '나중에',
  },
  ne: {
    badge: 'Level Zero पूरा भयो',
    startTitle: 'दैनिक कुराकानी (Social Fluency) मा अगाडि बढ्ने?',
    startBody: 'तपाईंले अक्षर, ध्वनि र Tongue Twisters पूरा गर्नुभयो। अब दैनिक कुराकानी सुरु गर्नुहोस् वा तलबाट अरू कोर्स छान्नुहोस्।',
    startPrimary: 'दैनिक कुराकानी सुरु गर्नुहोस्',
    resumeTitle: 'दैनिक कुराकानी निरन्तरता दिने?',
    resumeBody: (num, title) => `अध्याय ${num} · ${title} बाटै अगाडि बढ्नुहोस् वा तलबाट अरू कोर्स छान्नुहोस्।`,
    resumePrimary: (num) => `अध्याय ${num} जारी राख्नुहोस्`,
    doneTitle: 'Level Zero पूरा भयो',
    doneBody: 'तपाईंले दैनिक कुराकानी पहिल्यै पूरा गरिसक्नुभएको छ। तलबाट व्यावहारिक कोर्स वा कुनै पनि ट्र्याक छान्नुहोस्।',
    donePrimary: 'व्यावहारिक कोर्स हेर्नुहोस्',
    dismiss: 'अहिले होइन',
  },
}

/**
 * Conditional Learn prompt shown ONLY when arriving on Learn right after marking
 * Level Zero (Tongue Twisters) done, tailored to the learner's real Social Fluency state.
 */
export function resolveLevelZeroLearnPrompt({
  routePath,
  learning,
  socialStore = null,
  language = 'en',
}) {
  if (routePath !== LEVEL_ZERO_COMPLETED_ROUTE) return null
  if (learning?.responses?.[TONGUE_TWISTERS_DONE_KEY] !== '1') return null

  const copy = PROMPT_TEMPLATES[language] ?? PROMPT_TEMPLATES.en
  const social = socialResumeState(learning, socialStore)

  if (social.status === 'not-started') {
    return {
      status: social.status,
      badge: copy.badge,
      title: copy.startTitle,
      body: copy.startBody,
      primaryLabel: copy.startPrimary,
      primaryHref: social.href,
      dismissLabel: copy.dismiss,
    }
  }

  if (social.status === 'in-progress') {
    const id = padChapter(social.lessonNumber)
    const chapterTitle = socialChapterTitle(id, language)
    return {
      status: social.status,
      lessonNumber: social.lessonNumber,
      badge: copy.badge,
      title: copy.resumeTitle,
      body: copy.resumeBody(id, chapterTitle),
      primaryLabel: copy.resumePrimary(id),
      primaryHref: social.href,
      dismissLabel: copy.dismiss,
    }
  }

  return {
    status: social.status,
    badge: copy.badge,
    title: copy.doneTitle,
    body: copy.doneBody,
    primaryLabel: copy.donePrimary,
    primaryHref: social.href,
    dismissLabel: copy.dismiss,
  }
}
