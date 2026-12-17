import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { SupportLang } from '../types/course';
import './lesson-walkthrough.css';

export interface LessonWalkthroughTourProps {
  lessonNumber: number;
  mode: 'study' | 'practice';
  lang: SupportLang;
  /** Increment to manually start or replay the tour for the active mode. */
  triggerNonce: number;
  /** Called when the learner finishes the Study tour and chooses to continue into Practice. */
  onGoToPractice: () => void;
}

interface TourStepDef {
  id: string;
  selectors: readonly string[];
  pad?: number;
  radius?: number;
  /** True when the target lives inside the sticky .ip-mode-bar and shouldn't be scrolled under it. */
  isStickyHeader?: boolean;
  /** True for the final Study step that bridges smoothly into Practice mode. */
  handoffToPractice?: boolean;
  title: Record<SupportLang, string>;
  body: Record<SupportLang, string>;
}

interface SpotRect {
  top: number;
  left: number;
  width: number;
  height: number;
  radius: number;
}

const STORAGE_KEY = 'artico.sf.tour.v1';
const PRACTICE_HANDOFF_KEY = 'artico.sf.tour.continuePractice';

interface TourProgressState {
  studyDone?: boolean;
  practiceDone?: boolean;
}

function readTourState(): TourProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as TourProgressState) : {};
  } catch {
    return {};
  }
}

function writeTourState(patch: TourProgressState): void {
  try {
    const next = { ...readTourState(), ...patch };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* ignore private-mode quota */
  }
}

function hasTourQueryParam(): boolean {
  if (typeof window === 'undefined') return false;
  const search = new URLSearchParams(window.location.search);
  if (search.get('tour') === '1') return true;
  const hashQuery = window.location.hash.split('?')[1] || '';
  return new URLSearchParams(hashQuery).get('tour') === '1';
}

function isBlockingModalOpen(): boolean {
  return Boolean(
    document.querySelector('.ob-backdrop, .ac-modal-backdrop, .ac-gate-sheet, [data-studio="true"]')
  );
}

const UI_COPY: Record<
  SupportLang,
  {
    studyBadge: string;
    practiceBadge: string;
    back: string;
    next: string;
    skip: string;
    goToPractice: string;
    done: string;
    closeAria: string;
    dialogAria: string;
  }
> = {
  en: {
    studyBadge: 'Study Guide',
    practiceBadge: 'Practice Guide',
    back: 'Back',
    next: 'Next',
    skip: 'Skip',
    goToPractice: 'Go to Practice',
    done: 'Start practicing',
    closeAria: 'Close guide',
    dialogAria: 'Lesson walkthrough guide',
  },
  ja: {
    studyBadge: '学習ガイド',
    practiceBadge: '練習ガイド',
    back: '戻る',
    next: '次へ',
    skip: 'スキップ',
    goToPractice: '練習へ進む',
    done: '練習を始める',
    closeAria: 'ガイドを閉じる',
    dialogAria: 'レッスン案内ガイド',
  },
  ne: {
    studyBadge: 'अध्ययन गाइड',
    practiceBadge: 'अभ्यास गाइड',
    back: 'पछाडि',
    next: 'अर्को',
    skip: 'छोड्नुहोस्',
    goToPractice: 'अभ्यासमा जानुहोस्',
    done: 'अभ्यास सुरु गर्नुहोस्',
    closeAria: 'गाइड बन्द गर्नुहोस्',
    dialogAria: 'पाठ मार्गदर्शन गाइड',
  },
  zh: {
    studyBadge: '学习导览',
    practiceBadge: '练习导览',
    back: '上一步',
    next: '下一步',
    skip: '跳过',
    goToPractice: '前往练习',
    done: '开始练习',
    closeAria: '关闭导览',
    dialogAria: '课程引导',
  },
  ko: {
    studyBadge: '학습 가이드',
    practiceBadge: '연습 가이드',
    back: '이전',
    next: '다음',
    skip: '건너뛰기',
    goToPractice: '연습으로 이동',
    done: '연습 시작하기',
    closeAria: '가이드 닫기',
    dialogAria: '레슨 안내 가이드',
  },
};

export const GUIDE_BUTTON_LABEL: Record<SupportLang, string> = {
  en: 'Guide',
  ja: 'ガイド',
  ne: 'गाइड',
  zh: '导览',
  ko: '가이드',
};

const STUDY_STEPS: readonly TourStepDef[] = [
  {
    id: 'study-modes',
    selectors: ['.ip-mode-bar .ip-mode-switch'],
    pad: 6,
    radius: 14,
    isStickyHeader: true,
    title: {
      en: 'Study first, then Practice',
      ja: '「学習」で理解して、「練習」で話す',
      ne: 'पहिले Study, त्यसपछि Practice',
      zh: '先学表达，再开口练习',
      ko: '먼저 학습하고, 바로 연습하세요',
    },
    body: {
      en: 'Every chapter has two halves. Start in Study to hear natural phrases in context, then switch to Practice to speak them out loud.',
      ja: '各チャプターは2部構成です。まず「学習」で自然な表現とニュアンスをつかみ、その後「練習」で声に出して定着させます。',
      ne: 'प्रत्येक पाठ दुई भागमा छ। पहिले Study मा स्वाभाविक वाक्य र प्रयोग बुझ्नुहोस्, अनि Practice मा बोलेर अभ्यास गर्नुहोस्।',
      zh: '每一课都分为两部分：先在「学习」中听懂自然表达和语境，再切换到「练习」大声说出来。',
      ko: '모든 챕터는 두 부분으로 나뉘어 있어요. 먼저 학습에서 자연스러운 표현을 익히고, 연습에서 직접 소리 내어 말해 보세요.',
    },
  },
  {
    id: 'study-start',
    selectors: ['#study-00'],
    pad: 8,
    radius: 16,
    title: {
      en: 'Begin with the real situation',
      ja: 'まずは場面のイメージから',
      ne: 'वास्तविक अवस्थाबाट सुरु गर्नुहोस्',
      zh: '从真实场景切入',
      ko: '실제 상황부터 감을 잡아요',
    },
    body: {
      en: 'Section 00 sets the everyday moment so you know how the exchange actually feels before memorizing a single line.',
      ja: 'セクション00では、どんな空気感のやりとりかを最初に紹介しています。フレーズを覚える前に場面の感覚をつかみましょう。',
      ne: 'खण्ड 00 ले त्यो दैनिक भेटको माहोल बुझाउँछ, जसले वाक्य घोक्नुअघि नै वास्तविक संवादको अनुभूति दिन्छ।',
      zh: '第 00 节先带你进入日常场景，在记句子之前先感受真实对话的氛围与节奏。',
      ko: '00 섹션에서는 표현을 외우기 전에 실제 일상에서 어떤 분위기인지 먼저 가볍게 짚어 줍니다.',
    },
  },
  {
    id: 'study-phrases',
    selectors: ['#line-l1-st-1', '.ar-spatial-pill', '.ar-phrase-trigger', '[id^="line-"]'],
    pad: 8,
    radius: 14,
    title: {
      en: 'Tap any phrase to listen',
      ja: 'フレーズをタップして発音を聞く',
      ne: 'सुन्न जुनसुकै वाक्यमा ट्याप गर्नुहोस्',
      zh: '点击任意表达即可收听',
      ko: '표현을 눌러 바로 들어 보세요',
    },
    body: {
      en: 'Every phrase pill plays natural studio speech. Tap it as many times as you like to catch the rhythm and tone.',
      ja: 'フレーズをタップすると自然な音声が流れます。リズムやトーンが耳になじむまで何度でも聞き直せます。',
      ne: 'हरेक वाक्यमा ट्याप गर्दा स्वाभाविक स्टुडियो आवाज बज्छ। लय र लवज टिप्न जति पटक मन लाग्छ सुन्नुहोस्।',
      zh: '点击任意表达即可播放自然原声，可以反复听，熟悉真实语调和停顿节奏。',
      ko: '표현 카드를 누르면 자연스러운 원어민 음성이 바로 재생됩니다. 리듬과 억양이 익숙해질 때까지 여러 번 들어 보세요.',
    },
  },
  {
    id: 'study-notes',
    selectors: ['.ar-spatial-note', '.ar-note', '.pia-clean-note'],
    pad: 8,
    radius: 14,
    title: {
      en: 'Study the nuance notes',
      ja: 'ニュアンスのメモもチェック',
      ne: 'प्रयोग र सूक्ष्म अर्थका नोट पढ्नुहोस्',
      zh: '留意语境与语气说明',
      ko: '뉘앙스 노트를 함께 읽어 보세요',
    },
    body: {
      en: 'These short notes explain when a line sounds warm, casual, or polite—and the small details that make it sound natural.',
      ja: 'いつ使うと自然か、親しみやすいか丁寧かなど、リアルな会話で大切なニュアンスを短くまとめています。',
      ne: 'यी छोटा नोटहरूले कुन वाक्य कहिले न्यानो, अनौपचारिक वा विनम्र सुनिन्छ भन्ने व्यवहारिक कुरा प्रस्ट पार्छन्।',
      zh: '这些简短提示会告诉你每句话在什么场合最自然、语气偏随和还是客气。',
      ko: '언제 쓰면 자연스러운지, 친근한지 정중한지 실제 대화에서 중요한 뉘앙스를 짧게 정리해 두었어요.',
    },
  },
  {
    id: 'study-scene-controls',
    selectors: ['#l1-conv-1 .pia-controls', '.pia-player .pia-controls'],
    pad: 8,
    radius: 14,
    title: {
      en: 'Play the scene & toggle room ambience',
      ja: '会話まるごと再生と環境音のオン・オフ',
      ne: 'पूरा दृश्य सुन्नुहोस् र परिवेश ध्वनि चलाउनुहोस्',
      zh: '播放整段对话与环境音开关',
      ko: '전체 대화 재생과 배경 환경음 켜기/끄기',
    },
    body: {
      en: 'Press Play to watch and hear the full conversation. Use Ambience to turn subtle room background sound on or off anytime.',
      ja: '再生ボタンで会話全体をアニメーションと一緒に聞けます。「環境音」で場面のさりげない背景音をいつでもオン・オフできます。',
      ne: 'पूरा संवाद हेर्न र सुन्न Play थिच्नुहोस्। Ambience बटनबाट कोठा वा क्याफेको हल्का परिवेश ध्वनि अन वा अफ गर्न सक्नुहुन्छ।',
      zh: '点击播放键即可完整收看并收听整段场景对话；随时可用「环境音」开关控制微妙的现场背景声。',
      ko: '재생 버튼을 누르면 전체 대화가 애니메이션과 함께 재생됩니다. 환경음 버튼으로 공간 배경음을 언제든 켜고 끌 수 있어요.',
    },
  },
  {
    id: 'study-line-replay',
    selectors: ['#l1-conv-1 .pia-caption-dock', '.pia-player .pia-caption-dock'],
    pad: 8,
    radius: 16,
    title: {
      en: 'Replay one line or step line by line',
      ja: '1セリフだけ聞き直す・1行ずつ進む',
      ne: 'एउटै लाइन दोहोर्‍याउनुहोस् वा क्रमशः अघि बढ्नुहोस्',
      zh: '单句重听与逐句切换',
      ko: '한 줄 다시 듣기 & 한 문장씩 넘기기',
    },
    body: {
      en: 'Tap the active line to replay it right away, or use the arrows next to it to step forward and back one turn at a time.',
      ja: '表示中のセリフをタップするとその1行だけすぐ聞き直せます。横の矢印で1ターンずつ前後に移動できます。',
      ne: 'अहिलेको वाक्यमा ट्याप गरेर त्यही लाइन फेरि सुन्नुहोस्, वा छेउका तीर थिचेर एक-एक संवाद अघि-पछि सार्नुहोस्।',
      zh: '点击当前字幕即可立即重听这一句，点击旁边的箭头可以逐句向前或向后切换。',
      ko: '현재 자막을 누르면 그 문장만 바로 다시 들을 수 있고, 옆 화살표로 한 대사씩 천천히 넘겨 볼 수 있어요.',
    },
  },
  {
    id: 'study-transcript',
    selectors: ['#l1-conv-1 .pia-caption-transcript', '.pia-player .pia-caption-transcript'],
    pad: 6,
    radius: 14,
    title: {
      en: 'Expand the full transcript',
      ja: '会話の全文をまとめて見る',
      ne: 'पूरा संवाद एकैचोटि हेर्नुहोस्',
      zh: '展开完整对话稿',
      ko: '전체 대화 스크립트 펼치기',
    },
    body: {
      en: 'Open Full transcript to read every turn together and tap any line to jump straight to that moment in the scene.',
      ja: '「会話の全文」を開くと全体の流れを一目で確認でき、気になるセリフをタップすればその場面へすぐ戻れます。',
      ne: 'पूरा संवाद खोलेर सबै भनाइ एकसाथ पढ्न र जुनसुकै लाइनमा ट्याप गरेर सिधै त्यहाँ पुग्न सक्नुहुन्छ।',
      zh: '展开完整对话稿可一览全篇，点击任意一行即可直接跳到对应画面并收听。',
      ko: '전체 대화를 펼치면 모든 대사를 한눈에 보고, 원하는 문장을 눌러 바로 그 장면으로 이동할 수 있어요.',
    },
  },
  {
    id: 'study-to-practice',
    selectors: ['.ip-study-end', '.ip-mode-bar .ip-mode-switch a[href*="/practice"]'],
    pad: 8,
    radius: 16,
    handoffToPractice: true,
    title: {
      en: 'Ready? Step into Practice',
      ja: '読み終えたら「練習」へ',
      ne: 'तयार हुनुभयो? अब Practice मा जानुहोस्',
      zh: '看完就进入练习模式',
      ko: '이제 연습 모드로 넘어가 볼까요?',
    },
    body: {
      en: 'When you reach the end of Study, tap Go to Practice to shadow key phrases, rehearse inside the scene, and test real situations.',
      ja: '学習の最後にあるボタンから「練習」へ進めます。シャドーイング、場面リハーサル、実践クイズまで一気に試せます。',
      ne: 'अध्ययनको अन्त्यमा Practice मा गएर मुख्य वाक्यको स्याडोइङ, दृश्य रिहर्सल र वास्तविक अवस्थाको अभ्यास गर्न सक्नुहुन्छ।',
      zh: '学完后点击「前往练习」，即可体验跟读练习、角色排练室和真实情境自测。',
      ko: '학습을 마친 뒤 연습으로 이동하면 쉐도잉, 장면 리허설 스튜디오, 실전 상황 퀴즈까지 이어서 할 수 있어요.',
    },
  },
];

const PRACTICE_STEPS: readonly TourStepDef[] = [
  {
    id: 'practice-select',
    selectors: ['.prac-picker-card .prac-toolbar', '.prac-picker-card .prac-quick-links', '.prac-picker-card'],
    pad: 8,
    radius: 14,
    title: {
      en: 'Choose or clear expressions',
      ja: '練習したい表現を選ぶ・クリアする',
      ne: 'अभ्यास गर्ने वाक्य छान्नुहोस् वा हटाउनुहोस्',
      zh: '筛选、选择或清空表达',
      ko: '연습할 표현 고르기 & 초기화',
    },
    body: {
      en: 'Filter by Essential or All, tap Clear or Select, and pick the exact phrases you want to focus on today.',
      ja: '「基本フレーズ」や「すべて」で絞り込み、全解除・選択を使って今日重点的に言いたい表現だけを選べます。',
      ne: 'मुख्य वा सबै वाक्य छानेर, Clear वा Select प्रयोग गरी आज अभ्यास गर्न चाहेको ठ्याक्कै वाक्य रोज्नुहोस्।',
      zh: '可按核心或全部筛选，也能一键清空或全选，挑出今天最想重点练的句子。',
      ko: '핵심 표현이나 전체 목록으로 필터링하고, 선택/해제 버튼으로 오늘 집중해서 말할 문장만 골라 보세요.',
    },
  },
  {
    id: 'practice-shadowing',
    selectors: ['.prac-picker-card .prac-start-btn'],
    pad: 8,
    radius: 14,
    title: {
      en: 'Practice selected with shadowing',
      ja: '選んだフレーズをシャドーイング',
      ne: 'छानिएका वाक्य स्याडोइङ अभ्यास गर्नुहोस्',
      zh: '开始跟读所选表达',
      ko: '선택한 표현으로 쉐도잉 시작',
    },
    body: {
      en: 'Tap Practice selected to enter focused shadowing—listen, speak out loud, record yourself, and track how comfortable each line feels.',
      ja: 'ここを押すと集中シャドーイングが始まります。聞いて声に出し、自分の声を録音しながら手応えを記録できます。',
      ne: 'यहाँ थिचेपछि एकाग्र स्याडोइङ सुरु हुन्छ—सुन्नुहोस्, ठूलो स्वरमा दोहोर्‍याउनुहोस्, आफ्नै आवाज रेकर्ड गर्नुहोस्।',
      zh: '点击「练习所选内容」即可进入专注跟读：听原声、大声复述、录音回听并标记熟练度。',
      ko: '이 버튼을 누르면 집중 쉐도잉이 시작됩니다. 듣고 따라 말하며 내 목소리를 녹음하고 익숙해진 정도를 체크해 보세요.',
    },
  },
  {
    id: 'practice-rehearsal',
    selectors: ['#scene-rehearsal'],
    pad: 8,
    radius: 16,
    title: {
      en: 'Rehearsal Studio: step into the scene',
      ja: 'リハーサルスタジオで掛け合い練習',
      ne: 'रिहर्सल स्टुडियो: दृश्यभित्रै पात्र बनेर बोल्नुहोस्',
      zh: '排练室：走进场景亲自对戏',
      ko: '리허설 스튜디오: 장면 속 역할로 대화하기',
    },
    body: {
      en: 'Play a role opposite your animated partner. Pick a scene, lower hints as you gain confidence, or open fullscreen Studio with optional camera and recording.',
      ja: 'キャラクターの相手役になって実際の掛け合いを練習できます。ヒントを減らしたり、カメラや録音付きのフル画面スタジオも使えます。',
      ne: 'एनिमेटेड पात्रसँगै संवादको भूमिका खेल्नुहोस्। सङ्केत कम गर्दै जानुहोस् वा क्यामेरा र रेकर्डिङसहित स्टुडियो खोल्नुहोस्।',
      zh: '扮演场景中的一个角色与动画搭档对戏。可以逐步减少提示词，或打开全屏排练室使用本地摄像头与录制功能。',
      ko: '애니메이션 파트너와 역할을 맡아 실제 대화를 주고받아 보세요. 힌트를 줄이거나 카메라·녹음이 가능한 전체 화면 스튜디오도 열 수 있어요.',
    },
  },
  {
    id: 'practice-situations',
    selectors: ['#ip-situations'],
    pad: 8,
    radius: 16,
    title: {
      en: 'Check real-life situations',
      ja: '実際の場面クイズで力試し',
      ne: 'वास्तविक अवस्थाको परीक्षा दिनुहोस्',
      zh: '真实情境自测',
      ko: '실전 상황 퀴즈로 점검하기',
    },
    body: {
      en: 'Test your instincts on everyday scenarios. Every option has audio and explains why it sounds natural—or why it feels off.',
      ja: 'よくある場面でいちばん自然な返し方を選びましょう。すべての選択肢に音声と「なぜ自然か・不自然か」の解説がついています。',
      ne: 'दैनिक परिस्थितिमा सबैभन्दा स्वाभाविक जवाफ छान्नुहोस्। हरेक विकल्पमा आवाज र किन मिल्यो वा मिलेन भन्ने व्याख्या छ।',
      zh: '在真实日常情境中检验你的语感。每个选项都配有原声朗读，并解释为什么地道或为什么不够自然。',
      ko: '일상 속 다양한 상황에서 가장 자연스러운 대답을 골라 보세요. 모든 보기에 음성과 자연스러운/어색한 이유 해설이 담겨 있어요.',
    },
  },
];

function findTargetElement(selectors: readonly string[]): HTMLElement | null {
  for (const selector of selectors) {
    const el = document.querySelector(selector);
    if (el instanceof HTMLElement) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) return el;
    }
  }
  return null;
}

function getScrollParent(): HTMLElement | null {
  return document.getElementById('aw-content');
}

function scrollTargetComfortably(el: HTMLElement, isStickyHeader: boolean): void {
  if (isStickyHeader) {
    const scroller = getScrollParent();
    if (scroller && scroller.scrollTop > 180) {
      scroller.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }

  const scroller = getScrollParent();
  const modeBar = document.querySelector('.ip-mode-bar');
  const stickyBottom = modeBar ? modeBar.getBoundingClientRect().bottom : 0;
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;

  if (scroller) {
    const scrollerRect = scroller.getBoundingClientRect();
    const minTop = Math.max(stickyBottom, scrollerRect.top) + 18;
    const desiredTop =
      rect.height > vh * 0.45
        ? minTop + 6
        : Math.max(minTop + 10, Math.min(vh * 0.24, vh - rect.height - 230));
    const delta = rect.top - desiredTop;
    if (Math.abs(delta) > 12) {
      const targetScrollTop = Math.max(0, scroller.scrollTop + delta);
      scroller.scrollTo({ top: targetScrollTop, behavior: 'smooth' });
    }
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function computeSpotRect(el: HTMLElement, pad: number, radius: number, isStickyHeader: boolean): SpotRect {
  const r = el.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const modeBar = !isStickyHeader ? document.querySelector('.ip-mode-bar') : null;
  const safeTopBound = modeBar ? Math.max(8, modeBar.getBoundingClientRect().bottom + 4) : 8;

  const rawTop = Math.max(safeTopBound, r.top - pad);
  const rawLeft = Math.max(8, r.left - pad);
  const rawRight = Math.min(vw - 8, r.right + pad);
  // Clamp very tall sections so both the framed highlight and guide card fit comfortably in view
  const maxVisibleHeight = Math.max(120, Math.min(r.height + pad * 2, vh * 0.56));
  const rawBottom = Math.min(vh - 12, rawTop + maxVisibleHeight, r.bottom + pad);

  return {
    top: rawTop,
    left: rawLeft,
    width: Math.max(36, rawRight - rawLeft),
    height: Math.max(32, rawBottom - rawTop),
    radius,
  };
}

export const LessonWalkthroughTour: React.FC<LessonWalkthroughTourProps> = ({
  lessonNumber,
  mode,
  lang,
  triggerNonce,
  onGoToPractice,
}) => {
  const copy = UI_COPY[lang] ?? UI_COPY.en;
  const allSteps = mode === 'practice' ? PRACTICE_STEPS : STUDY_STEPS;

  const [open, setOpen] = useState(false);
  const [steps, setSteps] = useState<TourStepDef[]>([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [spot, setSpot] = useState<SpotRect | null>(null);
  const [popoverPos, setPopoverPos] = useState<{ top: number; left: number } | null>(null);

  const popoverRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef(triggerNonce);
  const autoAttemptedRef = useRef<string>('');

  const resolveActiveSteps = useCallback((): TourStepDef[] => {
    return allSteps.filter((step) => findTargetElement(step.selectors) !== null);
  }, [allSteps]);

  const startTour = useCallback(() => {
    const resolved = resolveActiveSteps();
    if (!resolved.length) return;
    setSteps(resolved);
    setStepIdx(0);
    setOpen(true);
  }, [resolveActiveSteps]);

  // Manual trigger via the "Guide" button in .ip-mode-bar
  useEffect(() => {
    if (triggerNonce === lastTriggerRef.current) return;
    lastTriggerRef.current = triggerNonce;
    startTour();
  }, [triggerNonce, startTour]);

  // Reset when mode or lesson changes
  useEffect(() => {
    setOpen(false);
    setSpot(null);
    setPopoverPos(null);
  }, [lessonNumber, mode]);

  // Auto-launch once on free Chapter 01 (or anytime ?tour=1 is present), waiting until Onboarding/SignIn closes
  useEffect(() => {
    const key = `${lessonNumber}:${mode}`;
    if (autoAttemptedRef.current === key) return;

    const forceTour = hasTourQueryParam();
    const state = readTourState();
    let practiceHandoff = false;
    try {
      practiceHandoff = sessionStorage.getItem(PRACTICE_HANDOFF_KEY) === '1';
    } catch {
      practiceHandoff = false;
    }

    const shouldAuto =
      forceTour ||
      (lessonNumber === 1 &&
        ((mode === 'study' && !state.studyDone) ||
          (mode === 'practice' && (practiceHandoff || !state.practiceDone))));

    if (!shouldAuto) {
      autoAttemptedRef.current = key;
      return;
    }

    let cancelled = false;
    let pollTimer = 0;
    let startTimer = 0;

    const tryLaunch = () => {
      if (cancelled) return;
      if (isBlockingModalOpen()) {
        pollTimer = window.setTimeout(tryLaunch, 320);
        return;
      }
      const resolved = resolveActiveSteps();
      if (!resolved.length) {
        pollTimer = window.setTimeout(tryLaunch, 260);
        return;
      }
      autoAttemptedRef.current = key;
      if (mode === 'practice' && practiceHandoff) {
        try {
          sessionStorage.removeItem(PRACTICE_HANDOFF_KEY);
        } catch {
          /* ignore */
        }
      }
      startTimer = window.setTimeout(() => {
        if (cancelled || isBlockingModalOpen()) return;
        const fresh = resolveActiveSteps();
        if (!fresh.length) return;
        setSteps(fresh);
        setStepIdx(0);
        setOpen(true);
      }, 360);
    };

    pollTimer = window.setTimeout(tryLaunch, 320);
    return () => {
      cancelled = true;
      window.clearTimeout(pollTimer);
      window.clearTimeout(startTimer);
    };
  }, [lessonNumber, mode, resolveActiveSteps]);

  const currentStep = steps[stepIdx] ?? null;

  const markCurrentModeDone = useCallback(() => {
    if (lessonNumber === 1) {
      writeTourState(mode === 'practice' ? { practiceDone: true } : { studyDone: true });
    }
    try {
      sessionStorage.removeItem(PRACTICE_HANDOFF_KEY);
    } catch {
      /* ignore */
    }
  }, [lessonNumber, mode]);

  const handleClose = useCallback(() => {
    markCurrentModeDone();
    setOpen(false);
  }, [markCurrentModeDone]);

  const handleNext = useCallback(() => {
    if (!currentStep) {
      handleClose();
      return;
    }
    if (stepIdx < steps.length - 1) {
      setStepIdx((prev) => prev + 1);
      return;
    }
    if (currentStep.handoffToPractice) {
      if (lessonNumber === 1) {
        writeTourState({ studyDone: true });
      }
      try {
        sessionStorage.setItem(PRACTICE_HANDOFF_KEY, '1');
      } catch {
        /* ignore */
      }
      setOpen(false);
      onGoToPractice();
      return;
    }
    handleClose();
  }, [currentStep, handleClose, lessonNumber, onGoToPractice, stepIdx, steps.length]);

  const handleBack = useCallback(() => {
    setStepIdx((prev) => Math.max(0, prev - 1));
  }, []);

  // Scroll target into view and keep spotlight + popover tightly locked to it
  const syncGeometry = useCallback(() => {
    if (!open || !currentStep) return;
    const el = findTargetElement(currentStep.selectors);
    if (!el) return;

    const nextSpot = computeSpotRect(
      el,
      currentStep.pad ?? 8,
      currentStep.radius ?? 14,
      Boolean(currentStep.isStickyHeader)
    );
    setSpot(nextSpot);

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardW = Math.min(356, vw - 24);
    const cardH = popoverRef.current?.offsetHeight || 196;
    const gap = 16;

    const spaceBelow = vh - (nextSpot.top + nextSpot.height + gap);
    const spaceAbove = nextSpot.top - gap;

    let top: number;
    if (spaceBelow >= cardH + 10) {
      top = nextSpot.top + nextSpot.height + gap;
    } else if (spaceAbove >= cardH + 10) {
      top = nextSpot.top - gap - cardH;
    } else {
      top = Math.max(12, vh - cardH - 14);
    }

    const centeredLeft = nextSpot.left + nextSpot.width / 2 - cardW / 2;
    const left = Math.max(12, Math.min(vw - cardW - 12, centeredLeft));
    setPopoverPos({ top, left });
  }, [currentStep, open]);

  useEffect(() => {
    if (!open || !currentStep) return;
    const el = findTargetElement(currentStep.selectors);
    if (!el) return;

    scrollTargetComfortably(el, Boolean(currentStep.isStickyHeader));
    syncGeometry();

    // Re-sync smoothly across the ~420ms scroll settle so the spotlight glides cleanly
    let raf = 0;
    const start = performance.now();
    const settle = () => {
      syncGeometry();
      if (performance.now() - start < 460) {
        raf = requestAnimationFrame(settle);
      }
    };
    raf = requestAnimationFrame(settle);

    const scroller = getScrollParent();
    const onScrollOrResize = () => syncGeometry();
    scroller?.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onScrollOrResize) : null;
    ro?.observe(el);
    if (popoverRef.current) ro?.observe(popoverRef.current);

    return () => {
      cancelAnimationFrame(raf);
      scroller?.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      ro?.disconnect();
    };
  }, [currentStep, open, syncGeometry]);

  // Re-measure once popover mounts so cardH is exact
  useLayoutEffect(() => {
    if (open) syncGeometry();
  }, [open, stepIdx, syncGeometry]);

  // Keyboard navigation
  useEffect(() => {
    if (!open) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        handleClose();
      } else if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        handleNext();
      } else if (ev.key === 'ArrowLeft' && stepIdx > 0) {
        ev.preventDefault();
        handleBack();
      }
    };
    document.addEventListener('keydown', onKey, true);
    popoverRef.current?.focus({ preventScroll: true });
    return () => document.removeEventListener('keydown', onKey, true);
  }, [handleBack, handleClose, handleNext, open, stepIdx]);

  const portalRoot = useMemo(() => {
    if (typeof document === 'undefined') return null;
    return document.querySelector('.aw-app') ?? document.body;
  }, [open]);

  if (!open || !currentStep || !spot || !portalRoot) return null;

  const isLast = stepIdx === steps.length - 1;
  const primaryLabel = isLast
    ? currentStep.handoffToPractice
      ? copy.goToPractice
      : copy.done
    : copy.next;

  return createPortal(
    <div className="lwt-layer" data-tour-mode={mode} data-tour-step={currentStep.id}>
      <div className="lwt-shield" aria-hidden="true" />
      <div
        className="lwt-spotlight"
        aria-hidden="true"
        style={{
          top: `${spot.top}px`,
          left: `${spot.left}px`,
          width: `${spot.width}px`,
          height: `${spot.height}px`,
          borderRadius: `${spot.radius}px`,
        }}
      />
      <div
        ref={popoverRef}
        className="lwt-popover"
        role="dialog"
        aria-modal="true"
        aria-label={copy.dialogAria}
        tabIndex={-1}
        lang={lang}
        style={
          popoverPos
            ? { top: `${popoverPos.top}px`, left: `${popoverPos.left}px` }
            : { top: '50%', left: '50%', opacity: 0 }
        }
      >
        <div className="lwt-popover-top">
          <span className="lwt-badge">
            <span>{mode === 'practice' ? copy.practiceBadge : copy.studyBadge}</span>
            <span aria-hidden="true">·</span>
            <span>
              {stepIdx + 1} / {steps.length}
            </span>
          </span>
          <button
            type="button"
            className="lwt-close-btn"
            onClick={handleClose}
            aria-label={copy.closeAria}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M4 4l8 8M12 4l-8 8"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <h3 className="lwt-title">{currentStep.title[lang] ?? currentStep.title.en}</h3>
        <p className="lwt-body">{currentStep.body[lang] ?? currentStep.body.en}</p>

        <div className="lwt-footer">
          <div className="lwt-dots" aria-hidden="true">
            {steps.map((s, i) => (
              <span
                key={s.id}
                className={`lwt-dot${i === stepIdx ? ' is-active' : i < stepIdx ? ' is-done' : ''}`}
              />
            ))}
          </div>

          <div className="lwt-actions">
            {!isLast && (
              <button type="button" className="lwt-btn-skip" onClick={handleClose}>
                {copy.skip}
              </button>
            )}
            {stepIdx > 0 && (
              <button type="button" className="lwt-btn-back" onClick={handleBack}>
                {copy.back}
              </button>
            )}
            <button type="button" className="lwt-btn-next" onClick={handleNext}>
              <span>{primaryLabel}</span>
              {(!isLast || currentStep.handoffToPractice) && <span aria-hidden="true">→</span>}
            </button>
          </div>
        </div>
      </div>
    </div>,
    portalRoot
  );
};
