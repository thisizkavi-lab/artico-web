import type { SupportLang } from './social-fluency/types/course';
import { socialChapterTitle } from './social-fluency/navigationLabels';
import { LEVEL_ZERO_COMPLETED_ROUTE, socialResumeState } from './levelZeroCompletion';
import { learnerStorage } from './account/learnerStorage';

export type MilestoneTier = 'chapter' | 'part' | 'course' | 'graduation';

export interface MilestoneAction {
  label: string;
  href: string;
}

export interface MilestonePayload {
  tier: MilestoneTier;
  kicker: string;
  heading: string;
  body: string;
  primaryAction: MilestoneAction;
  secondaryAction: MilestoneAction;
  tertiaryAction?: MilestoneAction;
  closeAria: string;
  dialogAria: string;
}

interface SocialPartSpec {
  partNumber: number;
  startLesson: number;
  endLesson: number;
  chapterCount: number;
  title: Record<SupportLang, string>;
}

export const SOCIAL_PARTS: readonly SocialPartSpec[] = [
  {
    partNumber: 1,
    startLesson: 1,
    endLesson: 41,
    chapterCount: 41,
    title: {
      en: 'People & Everyday Life',
      ja: '人とのつながりと毎日の暮らし',
      ne: 'मान्छेहरू र दैनिक जीवन',
      zh: '日常相处与生活',
      ko: '사람들과 나누는 일상',
    },
  },
  {
    partNumber: 2,
    startLesson: 42,
    endLesson: 77,
    chapterCount: 36,
    title: {
      en: 'Getting Things Done',
      ja: '街に出て用事をこなす',
      ne: 'बाहिरका दैनिक कामकाज',
      zh: '搞定生活大小事',
      ko: '일상 용무 해결하기',
    },
  },
  {
    partNumber: 3,
    startLesson: 78,
    endLesson: 103,
    chapterCount: 26,
    title: {
      en: 'Learning & Work',
      ja: '学びと仕事のコミュニケーション',
      ne: 'पढाइ र अफिसको कुराकानी',
      zh: '校园与职场沟通',
      ko: '캠퍼스와 직장 커뮤니케이션',
    },
  },
  {
    partNumber: 4,
    startLesson: 104,
    endLesson: 123,
    chapterCount: 20,
    title: {
      en: 'Talking About the World',
      ja: '身近な世界やカルチャーを語り合う',
      ne: 'वरपरको संसार र आजकलका कुरा',
      zh: '聊聊身边的世界',
      ko: '세상 이야기와 요즘 문화 나누기',
    },
  },
  {
    partNumber: 5,
    startLesson: 124,
    endLesson: 145,
    chapterCount: 22,
    title: {
      en: 'Expressing Yourself',
      ja: '自分らしい言葉とニュアンスで伝える',
      ne: 'आफ्नो मनको कुरा र विचार खुलेर राख्ने',
      zh: '真实表达自己',
      ko: '나다움과 섬세한 뉘앙스 표현하기',
    },
  },
];

function normLang(lang: string): SupportLang {
  return lang === 'ja' || lang === 'ne' || lang === 'zh' || lang === 'ko' ? lang : 'en';
}

const COMMON_COPY: Record<
  SupportLang,
  {
    home: string;
    outline: string;
    allCourses: string;
    close: string;
  }
> = {
  en: {
    home: 'Home',
    outline: 'Course outline',
    allCourses: 'All courses',
    close: 'Close',
  },
  ja: {
    home: 'ホーム',
    outline: 'コース一覧',
    allCourses: 'すべてのコース',
    close: '閉じる',
  },
  ne: {
    home: 'होम',
    outline: 'कोर्स सूची',
    allCourses: 'सबै कोर्स',
    close: 'बन्द गर्नुहोस्',
  },
  zh: {
    home: '主页',
    outline: '课程目录',
    allCourses: '全部课程',
    close: '关闭',
  },
  ko: {
    home: '홈',
    outline: '코스 목차',
    allCourses: '전체 코스',
    close: '닫기',
  },
};

export function getSocialMilestoneTier(lessonNumber: number): MilestoneTier {
  if (lessonNumber === 145) return 'graduation';
  if (SOCIAL_PARTS.some((p) => p.endLesson === lessonNumber && p.partNumber < 5)) {
    return 'part';
  }
  return 'chapter';
}

export function buildSocialMilestonePayload({
  lessonNumber,
  chapterTitle,
  nextDisplayLabel,
  nextStudyHref,
  lang: rawLang,
}: {
  lessonNumber: number;
  chapterTitle: string;
  nextDisplayLabel: string;
  nextStudyHref: string;
  lang: string;
}): MilestonePayload {
  const lang = normLang(rawLang);
  const common = COMMON_COPY[lang];
  const pad2 = String(lessonNumber).padStart(2, '0');

  // Tier 4: Grand Graduation (Chapter 145 — all 5 parts & 145 chapters complete)
  if (lessonNumber === 145) {
    const grad: Record<
      SupportLang,
      {
        kicker: string;
        heading: string;
        body: string;
        primary: string;
        secondary: string;
        aria: string;
      }
    > = {
      en: {
        kicker: 'Social Fluency · All 145 chapters',
        heading: 'You graduated.',
        body: 'All five parts complete. Ready for an optional next step?',
        primary: 'The Other Half of English',
        secondary: 'Vocabulary (78 topics)',
        aria: 'Social Fluency graduation',
      },
      ja: {
        kicker: 'Social Fluency · 全145チャプター',
        heading: '卒業おめでとうございます。',
        body: '全5パートを完走しました。次は任意のステップへ進めます。',
        primary: 'The Other Half of English へ',
        secondary: '語彙（78テーマ）',
        aria: 'Social Fluency 卒業',
      },
      ne: {
        kicker: 'Social Fluency · सबै १४५ अध्याय',
        heading: 'बधाई छ, स्नातक पूरा भयो।',
        body: 'पाँचै भाग पूरा भयो। अब इच्छाअनुसार अर्को पाइला रोज्नुहोस्।',
        primary: 'The Other Half of English',
        secondary: 'शब्दकोश (७८ विषय)',
        aria: 'Social Fluency पूरा भयो',
      },
      zh: {
        kicker: '日常会话 · 全部 145 课',
        heading: '恭喜毕业。',
        body: '五个阶段全部完成，可以继续选修下一站。',
        primary: '探索《英语的另一半》',
        secondary: '词汇（78 个主题）',
        aria: '日常会话毕业',
      },
      ko: {
        kicker: '일상 회화 · 전체 145챕터',
        heading: '졸업을 축하해요.',
        body: '다섯 파트를 모두 마쳤어요. 선택 과정으로 이어갈 수 있어요.',
        primary: 'The Other Half of English',
        secondary: '어휘 (78개 주제)',
        aria: '일상 회화 졸업',
      },
    };
    const g = grad[lang];
    return {
      tier: 'graduation',
      kicker: g.kicker,
      heading: g.heading,
      body: g.body,
      primaryAction: { label: g.primary, href: '#/other-half' },
      secondaryAction: { label: g.secondary, href: '#/lesson/146/study' },
      tertiaryAction: { label: common.home, href: '#/home' },
      closeAria: common.close,
      dialogAria: g.aria,
    };
  }

  // Tier 2: Part Complete (Ch. 41, 77, 103, 123)
  const finishedPart = SOCIAL_PARTS.find((p) => p.endLesson === lessonNumber && p.partNumber < 5);
  if (finishedPart) {
    const nextPart = SOCIAL_PARTS[finishedPart.partNumber]!;
    const partCopy: Record<
      SupportLang,
      {
        kicker: string;
        heading: string;
        body: string;
        primary: string;
        aria: string;
      }
    > = {
      en: {
        kicker: `Part ${finishedPart.partNumber} · ${finishedPart.chapterCount} chapters`,
        heading: `Part ${finishedPart.partNumber} complete.`,
        body: `Next up: Part ${nextPart.partNumber}, ${nextPart.title.en}.`,
        primary: `Start Part ${nextPart.partNumber}`,
        aria: `Part ${finishedPart.partNumber} completed`,
      },
      ja: {
        kicker: `Part ${finishedPart.partNumber} · 全${finishedPart.chapterCount}チャプター`,
        heading: `Part ${finishedPart.partNumber} 完了。`,
        body: `次は Part ${nextPart.partNumber}「${nextPart.title.ja}」です。`,
        primary: `Part ${nextPart.partNumber} をはじめる`,
        aria: `Part ${finishedPart.partNumber} 完了`,
      },
      ne: {
        kicker: `भाग ${finishedPart.partNumber} · ${finishedPart.chapterCount} अध्याय`,
        heading: `भाग ${finishedPart.partNumber} पूरा भयो।`,
        body: `अर्को: भाग ${nextPart.partNumber}, ${nextPart.title.ne}।`,
        primary: `भाग ${nextPart.partNumber} सुरु गर्नुहोस्`,
        aria: `भाग ${finishedPart.partNumber} पूरा भयो`,
      },
      zh: {
        kicker: `Part ${finishedPart.partNumber} · 共 ${finishedPart.chapterCount} 课`,
        heading: `Part ${finishedPart.partNumber} 完成。`,
        body: `下一站：Part ${nextPart.partNumber}，${nextPart.title.zh}。`,
        primary: `开始 Part ${nextPart.partNumber}`,
        aria: `Part ${finishedPart.partNumber} 已完成`,
      },
      ko: {
        kicker: `Part ${finishedPart.partNumber} · ${finishedPart.chapterCount}개 챕터`,
        heading: `Part ${finishedPart.partNumber} 완료.`,
        body: `다음은 Part ${nextPart.partNumber}, ${nextPart.title.ko}입니다.`,
        primary: `Part ${nextPart.partNumber} 시작하기`,
        aria: `Part ${finishedPart.partNumber} 완료`,
      },
    };
    const pc = partCopy[lang];
    return {
      tier: 'part',
      kicker: pc.kicker,
      heading: pc.heading,
      body: pc.body,
      primaryAction: { label: pc.primary, href: nextStudyHref },
      secondaryAction: { label: common.outline, href: '#/courses?social' },
      tertiaryAction: { label: common.home, href: '#/home' },
      closeAria: common.close,
      dialogAria: pc.aria,
    };
  }

  // Tier 1: Regular Social Fluency chapter
  const chCopy: Record<
    SupportLang,
    { kicker: string; heading: string; body: string; primary: string; aria: string }
  > = {
    en: {
      kicker: `Chapter ${pad2} · ${chapterTitle}`,
      heading: 'Well done.',
      body: 'Ready for the next chapter whenever you are.',
      primary: `Continue to ${nextDisplayLabel}`,
      aria: 'Chapter completed',
    },
    ja: {
      kicker: `チャプター ${pad2} · ${chapterTitle}`,
      heading: 'お疲れさまでした。',
      body: '準備ができたら次のチャプターへ進みましょう。',
      primary: `${nextDisplayLabel} へ進む`,
      aria: 'チャプター完了',
    },
    ne: {
      kicker: `अध्याय ${pad2} · ${chapterTitle}`,
      heading: 'धेरै राम्रो।',
      body: 'तयार भएपछि अर्को अध्यायमा जानुहोस्।',
      primary: `${nextDisplayLabel} मा जानुहोस्`,
      aria: 'अध्याय पूरा भयो',
    },
    zh: {
      kicker: `第 ${pad2} 课 · ${chapterTitle}`,
      heading: '干得漂亮。',
      body: '准备好后，随时继续下一课。',
      primary: `继续 ${nextDisplayLabel}`,
      aria: '课程已完成',
    },
    ko: {
      kicker: `챕터 ${pad2} · ${chapterTitle}`,
      heading: '잘 마쳤어요.',
      body: '준비되면 다음 챕터로 이어가세요.',
      primary: `${nextDisplayLabel} 계속하기`,
      aria: '챕터 완료',
    },
  };
  const c = chCopy[lang];
  return {
    tier: 'chapter',
    kicker: c.kicker,
    heading: c.heading,
    body: c.body,
    primaryAction: { label: c.primary, href: nextStudyHref },
    secondaryAction: { label: common.outline, href: '#/courses?social' },
    tertiaryAction: { label: common.home, href: '#/home' },
    closeAria: common.close,
    dialogAria: c.aria,
  };
}

const FOUNDATION_DONE_STORAGE_KEY = 'artico.foundation.done.v1';

export function readFoundationDoneIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = learnerStorage(window.localStorage).getItem(FOUNDATION_DONE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function markFoundationLessonDone(id: string): string[] {
  const prev = readFoundationDoneIds();
  if (prev.includes(id)) return prev;
  const next = [...prev, id];
  if (typeof window !== 'undefined') {
    try {
      learnerStorage(window.localStorage).setItem(FOUNDATION_DONE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }
  return next;
}

export function buildFoundationMilestonePayload({
  id,
  learning,
  socialStore,
  lang: rawLang,
}: {
  id: string;
  learning: unknown;
  socialStore: unknown;
  lang: string;
}): MilestonePayload {
  const lang = normLang(rawLang);
  const common = COMMON_COPY[lang];

  if (id === 'orientation') {
    const c: Record<SupportLang, { kicker: string; heading: string; body: string; primary: string }> = {
      en: {
        kicker: 'Orientation · The big picture',
        heading: 'Great start.',
        body: 'Next, see how artico puts learning together.',
        primary: 'How artico works',
      },
      ja: {
        kicker: 'はじめに · 大きな全体像',
        heading: 'いいスタートです。',
        body: '次は artico の学び方を見てみましょう。',
        primary: 'artico の使い方へ',
      },
      ne: {
        kicker: 'अभिमुखीकरण · सुरुवाती दृष्टिकोण',
        heading: 'राम्रो सुरुवात।',
        body: 'अब artico ले कसरी सिकाउँछ हेरौँ।',
        primary: 'How artico works',
      },
      zh: {
        kicker: '起步导览 · 学习全貌',
        heading: '很好的开始。',
        body: '接下来看看 artico 的学习方式。',
        primary: '了解 artico 如何运作',
      },
      ko: {
        kicker: '오리엔테이션 · 큰 그림',
        heading: '좋은 시작이에요.',
        body: '이제 artico의 학습 방식을 살펴볼까요?',
        primary: 'artico 사용법 보기',
      },
    };
    const m = c[lang];
    return {
      tier: 'chapter',
      kicker: m.kicker,
      heading: m.heading,
      body: m.body,
      primaryAction: { label: m.primary, href: '#/foundation/how-it-works/study' },
      secondaryAction: { label: common.home, href: '#/home' },
      closeAria: common.close,
      dialogAria: m.heading,
    };
  }

  if (id === 'how-it-works') {
    const c: Record<SupportLang, { kicker: string; heading: string; body: string; primary: string }> = {
      en: {
        kicker: 'Orientation complete',
        heading: 'You are ready.',
        body: 'Start Level Zero, or pick any course from Learn.',
        primary: 'Start Level Zero',
      },
      ja: {
        kicker: 'はじめに完了',
        heading: '準備が整いました。',
        body: 'レベルゼロから始めるか、好きなコースを選べます。',
        primary: 'レベルゼロをはじめる',
      },
      ne: {
        kicker: 'अभिमुखीकरण पूरा भयो',
        heading: 'तपाईं तयार हुनुहुन्छ।',
        body: 'Level Zero बाट सुरु गर्नुहोस् वा अर्को कोर्स छान्नुहोस्।',
        primary: 'Level Zero सुरु गर्नुहोस्',
      },
      zh: {
        kicker: '导览完成',
        heading: '准备就绪。',
        body: '可以从 Level Zero 开始，或自由选择课程。',
        primary: '开始 Level Zero',
      },
      ko: {
        kicker: '오리엔테이션 완료',
        heading: '준비되었어요.',
        body: 'Level Zero부터 시작하거나 원하는 코스를 골라 보세요.',
        primary: 'Level Zero 시작하기',
      },
    };
    const m = c[lang];
    return {
      tier: 'part',
      kicker: m.kicker,
      heading: m.heading,
      body: m.body,
      primaryAction: { label: m.primary, href: '#/courses?foundation' },
      secondaryAction: { label: common.allCourses, href: '#/courses' },
      tertiaryAction: { label: common.home, href: '#/home' },
      closeAria: common.close,
      dialogAria: m.heading,
    };
  }

  if (id === 'letters') {
    const c: Record<SupportLang, { kicker: string; heading: string; body: string; primary: string }> = {
      en: {
        kicker: 'Level Zero · The Alphabet',
        heading: 'Nice work.',
        body: 'Next, practice writing each letter on paper.',
        primary: 'Write the alphabet',
      },
      ja: {
        kicker: 'レベルゼロ · アルファベット',
        heading: 'よくできました。',
        body: '次は紙に書いて、文字の形を手で覚えましょう。',
        primary: 'アルファベットを書くへ',
      },
      ne: {
        kicker: 'Level Zero · The Alphabet',
        heading: 'बधाई छ।',
        body: 'अब कागजमा अक्षर लेख्ने अभ्यास गरौँ।',
        primary: 'Write the alphabet',
      },
      zh: {
        kicker: 'Level Zero · 字母表',
        heading: '做得很好。',
        body: '接下来动笔书写，加深字形记忆。',
        primary: '书写字母',
      },
      ko: {
        kicker: 'Level Zero · 알파벳',
        heading: '잘했어요.',
        body: '이제 직접 종이에 쓰며 모양을 익혀 볼까요?',
        primary: '알파벳 쓰기',
      },
    };
    const m = c[lang];
    return {
      tier: 'chapter',
      kicker: m.kicker,
      heading: m.heading,
      body: m.body,
      primaryAction: { label: m.primary, href: '#/foundation/write/study' },
      secondaryAction: { label: common.home, href: '#/home' },
      closeAria: common.close,
      dialogAria: m.heading,
    };
  }

  if (id === 'write') {
    const c: Record<SupportLang, { kicker: string; heading: string; body: string; primary: string }> = {
      en: {
        kicker: 'Level Zero · Write the alphabet',
        heading: 'Well done.',
        body: 'Next, explore the real sounds behind these letters.',
        primary: 'Letters & sounds',
      },
      ja: {
        kicker: 'レベルゼロ · アルファベットを書く',
        heading: 'お疲れさまでした。',
        body: '次は26文字の奥にある英語の音へ進みましょう。',
        primary: '文字と音へ',
      },
      ne: {
        kicker: 'Level Zero · Write the alphabet',
        heading: 'स्याबास।',
        body: 'अब यी अक्षरका वास्तविक आवाजहरू सिकौँ।',
        primary: 'Letters & sounds',
      },
      zh: {
        kicker: 'Level Zero · 书写字母',
        heading: '干得漂亮。',
        body: '接下来探索 26 个字母背后的真实发音。',
        primary: '字母与发音',
      },
      ko: {
        kicker: 'Level Zero · 알파벳 쓰기',
        heading: '수고했어요.',
        body: '이제 글자 뒤에 숨은 영어 소리를 만나 볼까요?',
        primary: '글자와 소리',
      },
    };
    const m = c[lang];
    return {
      tier: 'chapter',
      kicker: m.kicker,
      heading: m.heading,
      body: m.body,
      primaryAction: { label: m.primary, href: '#/foundation/sounds/study' },
      secondaryAction: { label: common.home, href: '#/home' },
      closeAria: common.close,
      dialogAria: m.heading,
    };
  }

  if (id === 'sounds') {
    const c: Record<SupportLang, { kicker: string; heading: string; body: string; primary: string }> = {
      en: {
        kicker: 'Level Zero · Letters & sounds',
        heading: 'Great ears.',
        body: 'One final step to warm up your tongue and rhythm.',
        primary: 'Tongue Twisters',
      },
      ja: {
        kicker: 'レベルゼロ · 文字と音',
        heading: 'いい耳ですね。',
        body: '最後は早口言葉で口とリズムをほぐしましょう。',
        primary: '早口言葉へ',
      },
      ne: {
        kicker: 'Level Zero · Letters & sounds',
        heading: 'धेरै राम्रो।',
        body: 'अब Level Zero को अन्तिम चरण अभ्यास गरौँ।',
        primary: 'Tongue Twisters',
      },
      zh: {
        kicker: 'Level Zero · 字母与发音',
        heading: '听辨很棒。',
        body: '最后一关，用绕口令活动舌头与节奏。',
        primary: '绕口令',
      },
      ko: {
        kicker: 'Level Zero · 글자와 소리',
        heading: '소리에 익숙해졌어요.',
        body: '마지막 단계로 입과 리듬을 풀어 볼까요?',
        primary: 'Tongue Twisters',
      },
    };
    const m = c[lang];
    return {
      tier: 'chapter',
      kicker: m.kicker,
      heading: m.heading,
      body: m.body,
      primaryAction: { label: m.primary, href: '#/foundation/tongue-intro/study' },
      secondaryAction: { label: common.home, href: '#/home' },
      closeAria: common.close,
      dialogAria: m.heading,
    };
  }

  // Tier 3: Level Zero Complete (Tongue Twisters — HUGE celebration + conditional next course)
  const social = socialResumeState(learning, socialStore);
  const padCh = String(social.lessonNumber).padStart(2, '0');
  const resumeTitle = social.status === 'in-progress' ? socialChapterTitle(padCh, lang) : '';

  const lzCopy: Record<
    SupportLang,
    {
      kicker: string;
      heading: string;
      body: string;
      startSocial: string;
      resumeSocial: string;
      goApp: string;
    }
  > = {
    en: {
      kicker: 'Level Zero · All 4 lessons',
      heading: 'Level Zero complete.',
      body: 'Your foundation is set. Ready for your next course?',
      startSocial: 'Continue to Social Fluency',
      resumeSocial: `Continue Ch. ${padCh} · ${resumeTitle}`,
      goApp: 'Explore Application Courses',
    },
    ja: {
      kicker: 'レベルゼロ · 全4レッスン',
      heading: 'レベルゼロ完了。',
      body: '基礎が整いました。次のコースへ進みましょう。',
      startSocial: '日常のやりとりへ進む',
      resumeSocial: `Ch. ${padCh} · ${resumeTitle} を続ける`,
      goApp: '実践コースを見る',
    },
    ne: {
      kicker: 'Level Zero · सबै ४ पाठ',
      heading: 'Level Zero पूरा भयो।',
      body: 'तपाईंको आधार बलियो भयो। अब अर्को कोर्स सुरु गरौँ।',
      startSocial: 'Social Fluency सुरु गर्नुहोस्',
      resumeSocial: `अध्याय ${padCh} · ${resumeTitle}`,
      goApp: 'व्यावहारिक कोर्स हेर्नुहोस्',
    },
    zh: {
      kicker: 'Level Zero · 全部 4 课',
      heading: 'Level Zero 完成。',
      body: '基础已经打好，准备好进入下一门课了吗？',
      startSocial: '继续日常会话',
      resumeSocial: `继续第 ${padCh} 课 · ${resumeTitle}`,
      goApp: '探索应用课程',
    },
    ko: {
      kicker: 'Level Zero · 전체 4레슨',
      heading: 'Level Zero 완료.',
      body: '기초가 탄탄해졌어요. 다음 코스로 이어가 볼까요?',
      startSocial: '일상 회화 시작하기',
      resumeSocial: `Ch. ${padCh} · ${resumeTitle} 이어가기`,
      goApp: '실전 응용 코스 보기',
    },
  };
  const lz = lzCopy[lang];
  const primaryLabel =
    social.status === 'not-started'
      ? lz.startSocial
      : social.status === 'in-progress'
        ? lz.resumeSocial
        : lz.goApp;

  return {
    tier: 'course',
    kicker: lz.kicker,
    heading: lz.heading,
    body: lz.body,
    primaryAction: { label: primaryLabel, href: social.href },
    secondaryAction: { label: common.allCourses, href: `#${LEVEL_ZERO_COMPLETED_ROUTE}` },
    tertiaryAction: { label: common.home, href: '#/home' },
    closeAria: common.close,
    dialogAria: lz.heading,
  };
}
