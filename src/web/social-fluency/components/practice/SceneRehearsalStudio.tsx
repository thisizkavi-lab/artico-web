import React, { Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ConversationCardBlock, ConversationTurn, SupportLang } from '../../types/course';
import { resolveText } from '../../lib/i18n';
import { stopSpeech } from '../../lib/speech';
import {
  loadRecordingGroup,
  recordedClip,
  socialRecordingGroup,
} from '../../../recordedCourseAudio';
import { speakerGender } from './rehearsalCast';
import './scene-rehearsal.css';

const LazyRehearsalStage3D = React.lazy(() => import('./RehearsalStage3D'));

export interface SceneRehearsalStudioProps {
  lessonNumber: number;
  scenes: ConversationCardBlock[];
  lang: SupportLang;
  onComplete?: (lessonNumber: number) => void;
}

type HintLevel = 'full' | 'cue' | 'none';
type RehearsalPhase = 'setup' | 'active' | 'done';
type RecordPhase = 'idle' | 'permission' | 'ready' | 'recording' | 'saving';
type RecordFailure = 'mic' | 'error' | 'limit' | null;

interface RecordedTake {
  url: string;
  type: string;
  ext: string;
  video: boolean;
}

const HINT_LEVELS: readonly HintLevel[] = ['full', 'cue', 'none'];
const COMPLETIONS_STORAGE_KEY = 'artico:rehearsal-completions:v1';
const VIDEO_W = 960;
const VIDEO_H = 540;

const CURATED_CUES: Record<string, string[]> = {
  'l1-c1-t1': ['Morning', 'how … today?'],
  'l1-c1-t2': ['pretty well', 'how about you?'],
  'l1-c1-t3': ['keeping busy', 'early meeting'],
  'l1-c1-t4': ['hope', 'have a good one'],
};

const COPY_EN = {
  heading: 'Rehearse the scene',
  startFirst: 'Greet Sakura in the elevator. You go first.',
  startSecond: 'Your neighbor greets you in the elevator. Listen, then reply.',
  intro: 'Play one of the characters. Listen, then say your part out loud.',
  open: 'Set up rehearsal',
  role: 'Role',
  hints: 'Your hints',
  full: 'Full line',
  cue: 'Cue words',
  none: 'No hints',
  begin: 'Start rehearsal',
  your: 'Your turn',
  their: 'Listen',
  close: 'Close rehearsal',
  reset: 'Start over',
  replay: 'Replay',
  stop: 'Stop audio',
  advance: 'I said it',
  reveal: 'Show the line',
  hide: 'Hide the line',
  model: 'Hear the line',
  done: 'Try the other role, or repeat with fewer hints.',
  hidden: 'Say it in your own words.',
  offline: 'Audio couldn’t play. Read the line and continue.',
  skip: 'Continue without audio',
  switches: 'Switching roles restarts the scene.',
  peek: 'Show the original line if you get stuck.',
};

const COPY_BY_LANG: Partial<Record<SupportLang, typeof COPY_EN>> = {
  ja: {
    heading: '会話をリハーサル',
    startFirst: 'エレベーターで、あなたからさくらに挨拶しましょう。',
    startSecond: 'エレベーターで隣の人に挨拶されます。聞いてから返しましょう。',
    intro: '役を選んで、相手のセリフを聞き、自分の番で声に出しましょう。',
    open: 'リハーサルを準備',
    role: '役',
    hints: 'ヒント',
    full: '全文',
    cue: 'キーワード',
    none: 'ヒントなし',
    begin: 'リハーサルを始める',
    your: 'あなたの番',
    their: '相手の番',
    close: 'リハーサルを閉じる',
    reset: '最初から',
    replay: 'もう一度聞く',
    stop: '音声を止める',
    advance: '言えました',
    reveal: 'セリフを表示',
    hide: 'セリフを隠す',
    model: 'セリフを聞く',
    done: '役を交代するか、ヒントを減らしてもう一度試しましょう。',
    hidden: '自分の言葉で答えましょう。',
    offline: '音声を再生できません。セリフを読んで進めます。',
    skip: '音声なしで続ける',
    switches: '役を変えると最初に戻ります。',
    peek: '困ったら、元のセリフを表示できます。',
  },
  ne: {
    heading: 'कुराकानीको पूर्वाभ्यास',
    startFirst: 'लिफ्टमा साकुरालाई पहिले तपाईंले अभिवादन गर्नुहोस्।',
    startSecond: 'लिफ्टमा छिमेकीले अभिवादन गर्छन्। सुनेर जवाफ दिनुहोस्।',
    intro: 'पात्र छान्नुहोस्। पहिले सुन्नुहोस्, अनि आफ्नो पालोमा ठूलो स्वरमा बोल्नुहोस्।',
    open: 'पूर्वाभ्यासको तयारी',
    role: 'भूमिका',
    hints: 'तपाईंका सङ्केत',
    full: 'पूरै वाक्य',
    cue: 'मुख्य शब्दहरू',
    none: 'सङ्केत छैन',
    begin: 'पूर्वाभ्यास सुरु',
    your: 'तपाईंको पालो',
    their: 'सुन्नुहोस्',
    close: 'पूर्वाभ्यास बन्द',
    reset: 'सुरुदेखि',
    replay: 'फेरि सुन्नुहोस्',
    stop: 'अडियो रोक्नुहोस्',
    advance: 'मैले भनेँ',
    reveal: 'वाक्य देखाउनुहोस्',
    hide: 'वाक्य लुकाउनुहोस्',
    model: 'वाक्य सुन्नुहोस्',
    done: 'अर्को पात्र छान्नुहोस् वा अझ कम सङ्केतसहित फेरि गर्नुहोस्।',
    hidden: 'आफ्नै शब्दमा भन्नुहोस्।',
    offline: 'अडियो बजेन। वाक्य पढेर अघि बढ्न सक्नुहुन्छ।',
    skip: 'अडियोबिना अघि बढ्नुहोस्',
    switches: 'पात्र फेर्दा सुरुबाट अभ्यास हुन्छ।',
    peek: 'अलमल भए मूल वाक्य हेर्न सक्नुहुन्छ।',
  },
  zh: {
    heading: '排练对话',
    startFirst: '在电梯里，先跟小樱打个招呼。',
    startSecond: '邻居在电梯里向你打招呼。听完再回应。',
    intro: '选一个角色。先听，到你时大声说出自己的台词。',
    open: '准备排练',
    role: '角色',
    hints: '台词提示',
    full: '完整台词',
    cue: '关键词',
    none: '无提示',
    begin: '开始排练',
    your: '轮到你了',
    their: '听对方说',
    close: '关闭排练',
    reset: '重新开始',
    replay: '再听一遍',
    stop: '停止播放',
    advance: '我说完了',
    reveal: '显示台词',
    hide: '隐藏台词',
    model: '听这句台词',
    done: '换一个角色，或者减少提示，再试一遍。',
    hidden: '用自己的话回答。',
    offline: '无法播放音频。可以读出台词后继续。',
    skip: '不听音频，继续',
    switches: '换角色后将从头开始。',
    peek: '卡住了可以查看原台词。',
  },
  ko: {
    heading: '대화 리허설',
    startFirst: '엘리베이터에서 사쿠라에게 먼저 인사해 보세요.',
    startSecond: '엘리베이터에서 이웃이 먼저 인사해요. 듣고 답해 보세요.',
    intro: '역할을 고르세요. 상대의 말을 듣고 내 차례에 소리 내어 말하세요.',
    open: '리허설 준비',
    role: '역할',
    hints: '대사 힌트',
    full: '대사 전체',
    cue: '핵심 단어',
    none: '힌트 없음',
    begin: '리허설 시작',
    your: '내 차례',
    their: '상대 차례',
    close: '리허설 닫기',
    reset: '처음부터',
    replay: '다시 듣기',
    stop: '음성 정지',
    advance: '말했어요',
    reveal: '대사 보기',
    hide: '대사 숨기기',
    model: '대사 듣기',
    done: '역할을 바꾸거나 힌트를 줄여서 다시 연습하세요.',
    hidden: '내 말로 답해 보세요.',
    offline: '음성을 재생할 수 없어요. 대사를 읽고 계속할 수 있어요.',
    skip: '음성 없이 계속',
    switches: '역할을 바꾸면 처음부터 시작해요.',
    peek: '막히면 원래 대사를 볼 수 있어요.',
  },
};

const SCENE_UI: Record<SupportLang, {
  choose: string; scene: string; partial: string; text: string;
  more: string; wait: string; read: string; first: string; reply: string;
  firstWith: (partner: string) => string; replyTo: (partner: string) => string;
}> = {
  en: {
    choose: 'Choose a scene', scene: 'Scene', partial: 'Some lines are text only', text: 'Text only',
    more: 'Continue', wait: 'Loading audio…', read: 'Read', first: 'Start the conversation.', reply: 'Listen, then say your part.',
    firstWith: (p) => `You go first with ${p}.`,
    replyTo: (p) => `Listen to ${p}, then say your part.`,
  },
  ja: {
    choose: '場面を選ぶ', scene: '場面', partial: '一部のセリフは文字のみ', text: '文字のみ',
    more: '次へ', wait: '音声を読み込み中…', read: '読む', first: 'あなたから話しかけましょう。', reply: '相手のセリフを聞いて、自分の番に話しましょう。',
    firstWith: (p) => `あなたから ${p} に話しかけましょう。`,
    replyTo: (p) => `${p} のセリフを聞いて、自分の番に話しましょう。`,
  },
  ne: {
    choose: 'दृश्य छान्नुहोस्', scene: 'दृश्य', partial: 'केही वाक्यमा अडियो छैन', text: 'अडियो छैन',
    more: 'अगाडि बढ्नुहोस्', wait: 'अडियो लोड हुँदै छ…', read: 'पढ्नुहोस्', first: 'कुरा सुरु गर्नुहोस्।', reply: 'सुन्नुहोस् र आफ्नो पालोमा बोल्नुहोस्।',
    firstWith: (p) => `पहिले ${p} सँग कुरा सुरु गर्नुहोस्।`,
    replyTo: (p) => `${p} को कुरा सुन्नुहोस्, अनि आफ्नो पालोमा बोल्नुहोस्।`,
  },
  zh: {
    choose: '选择场景', scene: '场景', partial: '部分台词只有文字', text: '仅文字',
    more: '继续', wait: '正在加载音频…', read: '阅读', first: '请先开口。', reply: '听对方说完，轮到你时开口。',
    firstWith: (p) => `你先向 ${p} 开口。`,
    replyTo: (p) => `先听 ${p} 说，轮到你时开口。`,
  },
  ko: {
    choose: '장면 선택', scene: '장면', partial: '일부 대사는 글로만 제공돼요', text: '텍스트만',
    more: '계속', wait: '오디오 불러오는 중…', read: '읽기', first: '먼저 대화를 시작하세요.', reply: '상대의 말을 듣고 내 차례에 말해 보세요.',
    firstWith: (p) => `먼저 ${p}에게 말을 걸어 보세요.`,
    replyTo: (p) => `${p}의 말을 듣고 내 차례에 말해 보세요.`,
  },
};

const COMPLETE_UI: Record<SupportLang, { mark: string; marked: string; ready: string; again: string; badge: string }> = {
  en: { mark: 'Mark as complete', marked: 'Rehearsal complete', ready: 'Scene finished', again: 'Rehearse again', badge: 'Complete' },
  ja: { mark: '完了にする', marked: 'リハーサル完了', ready: '会話が終わりました', again: 'もう一度練習', badge: '完了' },
  ne: { mark: 'पूरा भएको चिन्ह लगाउने', marked: 'पूर्वाभ्यास पूरा भयो', ready: 'दृश्य सकियो', again: 'फेरि अभ्यास गर्ने', badge: 'पूरा' },
  zh: { mark: '标为完成', marked: '排练已完成', ready: '对话已结束', again: '再练一次', badge: '已完成' },
  ko: { mark: '완료로 표시', marked: '리허설 완료', ready: '대화가 끝났어요', again: '다시 연습하기', badge: '완료' },
};

const STUDIO_UI: Record<SupportLang, { enter: string; back: string }> = {
  en: { enter: 'Open studio', back: 'Back to Practice' },
  ja: { enter: 'スタジオを開く', back: '練習に戻る' },
  ne: { enter: 'अभ्यास स्टुडियो', back: 'अभ्यासमा फर्कनुहोस्' },
  zh: { enter: '打开排练室', back: '返回练习' },
  ko: { enter: '스튜디오 열기', back: '연습으로 돌아가기' },
};

const RECORD_UI: Record<SupportLang, {
  startHint: string; pendingHint: string; saved: string; micPaused: string;
  record: string; audio: string; video: string; skip: string; mic: string;
  error: string; clear: string; download: string; review: string; busy: string;
  next: string; mine: string; limit: string;
}> = {
  en: { startHint: 'Starts with Start rehearsal', pendingHint: 'Waiting for microphone…', saved: 'Recording stopped', micPaused: 'Microphone paused', record: 'Record rehearsal', audio: 'Audio only', video: 'Video + audio', skip: 'Continue without recording', mic: 'Microphone unavailable. You can still rehearse.', error: 'Couldn’t record in this browser.', clear: 'Clear', download: 'Download', review: 'Rehearsal preview', busy: 'Preparing preview…', next: 'Camera changes will apply to your next recording.', mine: 'You', limit: 'Recording stopped after 10 minutes.' },
  ja: { startHint: '開始を押すと録画・録音します', pendingHint: 'マイクの許可を待っています…', saved: '記録停止', micPaused: 'マイク停止中', record: 'リハーサルを録画・録音', audio: '音声のみ', video: '映像と音声', skip: '録画・録音せずに続ける', mic: 'マイクを使えません。練習は続けられます。', error: 'このブラウザでは録画・録音できません。', clear: '消去', download: 'ダウンロード', review: 'リハーサルのプレビュー', busy: 'プレビューを準備中…', next: 'カメラの変更は次の記録から反映されます。', mine: 'あなた', limit: '10分で録画・録音を停止しました。' },
  ne: { startHint: 'पूर्वाभ्यास सुरु गर्दा रेकर्ड हुन्छ', pendingHint: 'माइकको अनुमति पर्खँदै…', saved: 'रेकर्डिङ रोकियो', micPaused: 'माइक बन्द छ', record: 'अभ्यास रेकर्ड गर्ने', audio: 'आवाज मात्र', video: 'भिडियो र आवाज', skip: 'रेकर्ड नगरी अगाडि बढ्ने', mic: 'माइक चलेन। अभ्यास जारी राख्न सक्नुहुन्छ।', error: 'यो ब्राउजरमा रेकर्ड गर्न मिलेन।', clear: 'मेटाउने', download: 'डाउनलोड', review: 'अभ्यासको पूर्वावलोकन', busy: 'पूर्वावलोकन तयार हुँदै छ…', next: 'क्यामेराको परिवर्तन अर्को रेकर्डिङबाट लागू हुन्छ।', mine: 'तपाईं', limit: '१० मिनेटपछि रेकर्डिङ रोकियो।' },
  zh: { startHint: '点击开始排练后才录制', pendingHint: '正在等待麦克风权限…', saved: '录制已停止', micPaused: '麦克风已暂停', record: '记录排练', audio: '仅音频', video: '视频和音频', skip: '不录制，继续', mic: '麦克风不可用，仍可继续练习。', error: '当前浏览器无法录制。', clear: '清除', download: '下载', review: '排练预览', busy: '正在准备预览…', next: '摄像头的更改将在下次录制时生效。', mine: '你', limit: '已录制10分钟，录制已停止。' },
  ko: { startHint: '리허설 시작을 누르면 기록해요', pendingHint: '마이크 권한을 기다리는 중…', saved: '기록 중지됨', micPaused: '마이크 일시 정지', record: '리허설 녹화·녹음', audio: '음성만', video: '영상과 음성', skip: '녹화·녹음 없이 계속', mic: '마이크를 사용할 수 없어요. 연습은 계속할 수 있어요.', error: '이 브라우저에서는 녹화·녹음할 수 없어요.', clear: '지우기', download: '다운로드', review: '리허설 미리 보기', busy: '미리 보기 준비 중…', next: '카메라 변경은 다음 기록부터 적용돼요.', mine: '나', limit: '10분이 지나 기록을 중지했어요.' },
};

const CAMERA_UI: Record<SupportLang, {
  on: string; off: string; wait: string; error: string; self: string; private: string;
}> = {
  en: { on: 'Show my camera', off: 'Hide my camera', wait: 'Cancel camera', error: 'Camera unavailable', self: 'Your camera preview', private: 'Camera is only shown locally. With Record rehearsal on, a camera enabled at the start is included in the video.' },
  ja: { on: '自分のカメラを表示', off: 'カメラを非表示', wait: 'カメラをキャンセル', error: 'カメラを表示できません', self: '自分のカメラ映像', private: 'カメラはこの端末でのみ動作します。記録を有効にしてカメラをオンのまま開始すると、映像も記録されます。' },
  ne: { on: 'आफ्नो क्यामेरा हेर्ने', off: 'आफ्नो क्यामेरा लुकाउने', wait: 'क्यामेरा रद्द गर्ने', error: 'क्यामेरा चलेन', self: 'आफ्नो क्यामेराको दृश्य', private: 'क्यामेरा यही उपकरणमा मात्र चल्छ। रेकर्ड सुरु गर्दा क्यामेरा खुला छ भने भिडियो पनि रेकर्ड हुन्छ।' },
  zh: { on: '显示我的摄像头', off: '关闭我的摄像头', wait: '取消摄像头', error: '摄像头不可用', self: '你的摄像头预览', private: '摄像画面仅在此设备处理。开启录制且开始时摄像头已打开，录像会包含摄像画面。' },
  ko: { on: '내 카메라 보기', off: '내 카메라 숨기기', wait: '카메라 취소', error: '카메라를 사용할 수 없어요', self: '내 카메라 미리 보기', private: '카메라는 이 기기에서만 작동해요. 기록을 켜고 카메라가 켜진 채 시작하면 영상도 포함돼요.' },
};

function stopStream(stream: MediaStream | null | undefined) {
  stream?.getTracks().forEach((t) => t.stop());
}

function readCompletions(): Set<string> {
  try {
    const raw = JSON.parse(localStorage.getItem(COMPLETIONS_STORAGE_KEY) ?? '[]');
    return new Set(Array.isArray(raw) ? raw.filter((x): x is string => typeof x === 'string') : []);
  } catch {
    return new Set();
  }
}

function distinctCast(scene: ConversationCardBlock): ConversationTurn[] {
  return scene.turns.filter((turn, idx, arr) => arr.findIndex((t) => t.who === turn.who) === idx);
}

const CUE_STOPWORDS = new Set([
  'that', 'what', 'about', 'this', 'just', 'would', 'could', 'really', 'your',
  'some', 'have', 'there', 'they', 'were', 'going', 'will', 'been', 'from',
  'with', 'here', 'them', 'then', 'than', 'when', 'where', 'which', 'their',
  'should', 'into', 'very', 'more', 'much', 'also', 'well', 'okay', 'yeah',
]);

function cueWordsForTurn(turn: ConversationTurn): string[] {
  if (CURATED_CUES[turn.id]) return CURATED_CUES[turn.id]!;
  const words = turn.en.match(/[A-Za-z]+(?:['’][A-Za-z]+)*/g) ?? [];
  if (!words.length) return ['…'];
  if (words.length <= 2) return [words.join(' ')];

  const seenLower = new Set<string>();
  const uniqueContent: string[] = [];
  for (const w of words) {
    const lower = w.toLowerCase();
    if (w.length > 3 && !CUE_STOPWORDS.has(lower) && !seenLower.has(lower)) {
      seenLower.add(lower);
      uniqueContent.push(w);
    }
  }
  const pool = uniqueContent.length ? uniqueContent : words;
  if (pool.length === 1) return [pool[0]!];
  if (words.length <= 6) return [pool[0]!, pool[pool.length - 1]!];
  const mid = pool[Math.floor(pool.length / 2)]!;
  return Array.from(new Set([pool[0]!, mid, pool[pool.length - 1]!]));
}

function shortSceneTitle(scene: ConversationCardBlock, lang: SupportLang): string {
  const full = resolveText(scene.title, lang);
  if (lang !== 'en') return full;
  const trimmed = full.includes(': ') ? full.split(': ').slice(1).join(': ') : full;
  return trimmed
    .replace(/^Morning in the Apartment Elevator$/, 'Apartment elevator')
    .replace(/^Running Into Emma at the Cafe$/, 'Meeting Emma at the café');
}

function pickRecorderMime(withVideo: boolean): string | undefined {
  if (typeof MediaRecorder === 'undefined') return undefined;
  const list = withVideo
    ? ['video/webm;codecs=vp8,opus', 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm']
    : ['audio/webm;codecs=opus', 'audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/ogg;codecs=opus', 'audio/webm'];
  return list.find((m) => MediaRecorder.isTypeSupported(m));
}

async function patchWebmDuration(blob: Blob, durationSec: number): Promise<Blob> {
  if (!blob.type.includes('webm')) return blob;
  const bytes = new Uint8Array(await blob.slice(0, 4096).arrayBuffer());
  const view = new DataView(bytes.buffer);
  const findU32 = (sig: number) =>
    bytes.findIndex((_, i) => i + 4 <= bytes.length && view.getUint32(i) === sig);
  const seg = findU32(0x18538067);
  const info = findU32(0x1549a966);
  if (seg < 0 || bytes[seg + 4] !== 0x01 || bytes[seg + 5] !== 0xff || info <= seg || !(bytes[info + 4]! & 0x80)) {
    return blob;
  }
  const infoSize = bytes[info + 4]! & 0x7f;
  if (infoSize >= 116 || info + 5 + infoSize >= bytes.length || view.getUint32(info + 5 + infoSize) !== 0x1654ae6b) {
    return blob;
  }
  for (let i = info + 5; i < info + 5 + infoSize; i++) {
    if (view.getUint16(i) === 0x4489) return blob;
  }
  const durField = new Uint8Array(11);
  durField.set([0x44, 0x89, 0x88]);
  new DataView(durField.buffer).setFloat64(3, durationSec * 1000);
  return new Blob(
    [blob.slice(0, info + 4), Uint8Array.of(0x80 + infoSize + 11), durField, blob.slice(info + 5)],
    { type: blob.type }
  );
}

function drawCanvasPill(ctx: CanvasRenderingContext2D, text: string, x: number, y: number) {
  ctx.font = '600 22px system-ui, sans-serif';
  ctx.fillStyle = 'rgba(25, 46, 59, 0.92)';
  const w = ctx.measureText(text).width + 32;
  ctx.beginPath();
  if (ctx.roundRect) {
    ctx.roundRect(x, y, w, 38, 19);
    ctx.fill();
  } else {
    ctx.fillRect(x, y, w, 38);
  }
  ctx.fillStyle = '#ffffff';
  ctx.fillText(text, x + 16, y + 26);
}

function StudioIcon({ kind }: { kind: 'audio' | 'arrow' | 'close' | 'reset' | 'check' | 'stage' | 'stop' }) {
  const paths: Record<string, string> = {
    audio: 'M3 10v4h4l5 4V6l-5 4H3zm13-2a5 5 0 0 1 0 8m3-11a9 9 0 0 1 0 14',
    arrow: 'M4 12h15m-6-6 6 6-6 6',
    close: 'm6 6 12 12M18 6 6 18',
    reset: 'M3 12a9 9 0 1 1 2.6 6.4M3 6v6h6',
    check: 'm5 12 5 5L20 7',
    stage: 'M3 5h18v13H3zM8 21h8M12 18v3m-2-11 5 2-5 2z',
    stop: 'M8 8h8v8H8z',
  };
  return (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[kind]} />
    </svg>
  );
}

function RoleAvatar({ person }: { person: ConversationTurn }) {
  const palette = ['#547786', '#627250', '#855c60', '#675480', '#8a6645', '#486b65'];
  const norm = person.who.toLowerCase();
  const hash = Array.from(norm).reduce((acc, ch) => Math.imul(acc, 31) + (ch.codePointAt(0) ?? 0), 0) >>> 0;
  const fill = palette[
    norm === 'sakura' ? 0 : norm === 'neighbor' ? 1 : norm === 'emma' ? 2 : norm === 'sam' ? 3 : norm === 'raju' ? 4 : norm === 'maya' ? 5 : hash % palette.length
  ]!;
  const isFem = speakerGender(person.who) === 'female';
  return (
    <svg className="sr-role-avatar" viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill={fill} opacity=".22" />
      <path d="M3.4 20.1a8.6 8.6 0 0 1 17.2 0 12 12 0 0 1-17.2 0z" fill={fill} />
      {isFem && <path d="m6 8 2-3 4-1 4.6 1.5L18 9l.2 5.7L16 17l-8.3-.3L6 14z" fill="#343831" />}
      <path d="M8 9q0-3 4-3t4 3v4q-1 4-4 4t-4-4z" fill={norm === 'neighbor' ? '#d1a18a' : '#e4b798'} />
      <path
        d={isFem ? 'M7.2 10.7 6.8 7l2.4-2.4L13 4l3.2 1.5L17.7 9l-1.3 2-1.4-4-4.6.5z' : 'M7.4 10 7 8l1.5-3 4-1 3.5 1.2L17 9l-2 .8-2.4-3-3.3 1.4-.5 2.5z'}
        fill="#343831"
      />
      <path d="M9.6 11.6h.01m4.8 0h.01" fill="none" stroke="#302c28" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M10.9 14.3q1.05.65 2.2 0" fill="none" stroke="#825349" strokeWidth=".75" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Live 3D Language-Institute Classroom Rehearsal Stage (lazy-loaded Three.js WebGL).
 * Renders a lifelike Rocketbox classmate seated in a wooden classroom chair behind
 * a warm oak study table with an open textbook, synchronized lip-sync, and seated
 * hand gestures.
 */
function RehearsalPartnerStage(props: {
  scene: ConversationCardBlock;
  partner: ConversationTurn;
  turnIndex: number;
  turnId?: string;
  lang: SupportLang;
  speaking: boolean;
  split: boolean;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  stageCanvasRef: React.MutableRefObject<HTMLCanvasElement | null>;
}) {
  return (
    <Suspense
      fallback={
        <figure
          className={`sr-stage sr-stage-3d${props.speaking ? ' speaking' : ''}`}
          role="img"
          aria-label={`${resolveText(props.scene.title, props.lang)} · ${props.partner.who}`}
        >
          <div className="sr-stage-fallback" aria-hidden="true">
            <span>{props.partner.who}</span>
          </div>
          <figcaption className="sr-partner" lang="en">
            {props.partner.who}
          </figcaption>
        </figure>
      }
    >
      <LazyRehearsalStage3D {...props} />
    </Suspense>
  );
}

function useLocalCamera(active: boolean) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const reqRef = useRef(0);
  const modeRef = useRef<'off' | 'pending' | 'on'>('off');
  const [mode, setMode] = useState<'off' | 'pending' | 'on'>('off');
  const [error, setError] = useState(false);

  const release = useCallback(() => {
    ++reqRef.current;
    streamRef.current?.getTracks().forEach((t) => {
      t.onended = null;
      t.stop();
    });
    streamRef.current = null;
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.srcObject = null;
    }
    modeRef.current = 'off';
  }, []);

  const stop = useCallback(() => {
    release();
    setMode('off');
    setError(false);
  }, [release]);

  useEffect(() => {
    const onHidden = () => {
      if (document.hidden) stop();
    };
    const onOutside = (ev: PointerEvent) => {
      if (modeRef.current !== 'off' && !(ev.target as HTMLElement | null)?.closest?.('#scene-rehearsal')) {
        stop();
      }
    };
    document.addEventListener('visibilitychange', onHidden);
    document.addEventListener('pointerdown', onOutside);
    window.addEventListener('pagehide', stop);
    return () => {
      document.removeEventListener('visibilitychange', onHidden);
      document.removeEventListener('pointerdown', onOutside);
      window.removeEventListener('pagehide', stop);
      release();
    };
  }, [release, stop]);

  useLayoutEffect(() => {
    const el = videoRef.current;
    const stream = streamRef.current;
    const show = active && mode === 'on';
    if (!el || !stream) return;
    for (const track of stream.getVideoTracks()) track.enabled = show;
    if (show) {
      el.srcObject = stream;
      void el.play().catch(() => {});
    } else {
      el.pause();
      el.srcObject = null;
    }
  }, [active, mode]);

  const toggle = useCallback(async () => {
    if (modeRef.current !== 'off') {
      stop();
      return;
    }
    const id = ++reqRef.current;
    setError(false);
    modeRef.current = 'pending';
    setMode('pending');
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('no-camera');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 480 }, height: { ideal: 360 }, frameRate: { ideal: 24, max: 30 } },
        audio: false,
      });
      if (reqRef.current !== id) {
        stopStream(stream);
        return;
      }
      const tracks = stream.getVideoTracks();
      if (!tracks.length) {
        stopStream(stream);
        throw new Error('no-track');
      }
      streamRef.current = stream;
      for (const track of tracks) {
        track.enabled = false;
        track.onended = () => {
          if (reqRef.current === id) {
            stop();
            setError(true);
          }
        };
      }
      modeRef.current = 'on';
      setMode('on');
    } catch {
      if (reqRef.current === id) {
        stop();
        setError(true);
      }
    }
  }, [stop]);

  return { video: videoRef, mode, error, toggle, stop };
}

function useRehearsalRecorder(
  audioRef: React.RefObject<HTMLAudioElement | null>,
  cameraVideoRef: React.RefObject<HTMLVideoElement | null>,
  stageCanvasRef: React.MutableRefObject<HTMLCanvasElement | null>,
  meta: { partnerName: string; own: boolean; playing: boolean; camera: boolean; lang: SupportLang }
) {
  const [phase, setPhase] = useState<RecordPhase>('idle');
  const [failure, setFailure] = useState<RecordFailure>(null);
  const [elapsed, setElapsed] = useState(0);
  const [file, setFile] = useState<RecordedTake | null>(null);
  const [isVideo, setIsVideo] = useState(false);

  const metaRef = useRef(meta);
  metaRef.current = meta;
  const durationRef = useRef(0);
  const sessionRef = useRef<{
    writer: MediaRecorder;
    tracks: MediaStream;
    mic: MediaStream;
    source: MediaStreamAudioSourceNode;
    gate: GainNode;
    media: GainNode;
    mix: MediaStreamAudioDestinationNode;
    start: number;
    timer: number;
    frame: number;
    video: boolean;
  } | null>(null);
  const genRef = useRef(0);
  const objectUrlRef = useRef('');
  const phaseRef = useRef<RecordPhase>('idle');
  const armedMicRef = useRef<MediaStream | null>(null);
  const pendingMicRef = useRef<MediaStream | null>(null);
  const armTimerRef = useRef<number>(0);
  const playerRef = useRef<HTMLMediaElement | null>(null);
  const audioGraphRef = useRef<{ context: AudioContext; media: MediaElementAudioSourceNode } | null>(null);
  const mountedRef = useRef(false);

  const applyGate = useCallback((ownTurn: boolean, modelPlaying = false) => {
    const s = sessionRef.current;
    if (!s || s.writer.state !== 'recording') return;
    s.mic.getAudioTracks().forEach((t) => {
      t.enabled = ownTurn && !modelPlaying;
    });
    s.gate.gain.value = ownTurn && !modelPlaying ? 1 : 0;
    s.media.gain.value = ownTurn && !modelPlaying ? 0 : 1;
  }, []);

  useLayoutEffect(() => {
    applyGate(meta.own, meta.playing);
  }, [meta.own, meta.playing, applyGate]);

  const setPhaseSync = useCallback((next: RecordPhase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const releaseArmed = useCallback(() => {
    window.clearTimeout(armTimerRef.current);
    stopStream(armedMicRef.current);
    armedMicRef.current = null;
    stopStream(pendingMicRef.current);
    pendingMicRef.current = null;
  }, []);

  useEffect(() => {
    if (phase !== 'recording') return;
    const id = window.setInterval(() => {
      if (sessionRef.current) {
        setElapsed(Math.floor((performance.now() - sessionRef.current.start) / 1000));
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [phase]);

  const end = useCallback(
    (moveToSaving = true) => {
      const s = sessionRef.current;
      if (!s) return;
      sessionRef.current = null;
      window.clearTimeout(s.timer);
      cancelAnimationFrame(s.frame);
      s.gate.gain.value = 0;
      s.media.gain.value = 0;
      stopStream(s.mic);
      durationRef.current = Math.max(0.12, (performance.now() - s.start) / 1000);
      if (s.writer.state !== 'inactive') {
        try {
          s.writer.stop();
        } catch {
          /* ignore */
        }
      }
      stopStream(s.tracks);
      stopStream(s.mix.stream);
      try {
        s.source.disconnect();
        s.gate.disconnect();
        s.media.disconnect();
        audioGraphRef.current?.media.disconnect(s.media);
      } catch {
        /* ignore */
      }
      if (moveToSaving) setPhaseSync('saving');
    },
    [setPhaseSync]
  );

  const clear = useCallback(() => {
    const wasActive = phaseRef.current !== 'idle';
    ++genRef.current;
    releaseArmed();
    end(false);
    if (playerRef.current) {
      playerRef.current.pause();
      playerRef.current.removeAttribute('src');
      playerRef.current.load();
    }
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    objectUrlRef.current = '';
    if (wasActive) setPhaseSync('idle');
    setFile(null);
    setFailure(null);
  }, [end, releaseArmed, setPhaseSync]);

  useEffect(() => {
    mountedRef.current = true;
    const onHidden = () => {
      if (!document.hidden) return;
      playerRef.current?.pause();
      if (phaseRef.current === 'recording') end();
      else if (phaseRef.current === 'permission' || phaseRef.current === 'ready') clear();
    };
    const onOutside = (ev: PointerEvent) => {
      if ((ev.target as HTMLElement | null)?.closest?.('#scene-rehearsal')) return;
      playerRef.current?.pause();
      if (phaseRef.current === 'recording') end();
      else if (phaseRef.current === 'permission' || phaseRef.current === 'ready') clear();
    };
    document.addEventListener('visibilitychange', onHidden);
    document.addEventListener('pointerdown', onOutside);
    window.addEventListener('pagehide', clear);
    return () => {
      mountedRef.current = false;
      document.removeEventListener('visibilitychange', onHidden);
      document.removeEventListener('pointerdown', onOutside);
      window.removeEventListener('pagehide', clear);
      ++genRef.current;
      releaseArmed();
      end(false);
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
      const ctx = audioGraphRef.current?.context;
      if (ctx && ctx.state !== 'closed') void ctx.close().catch(() => {});
    };
  }, [clear, end, releaseArmed]);

  const arm = useCallback(async () => {
    if (phaseRef.current !== 'idle') return;
    const id = ++genRef.current;
    setPhaseSync('permission');
    setFailure(null);
    try {
      if (!window.MediaRecorder || !window.AudioContext || !navigator.mediaDevices?.getUserMedia) {
        throw new Error('unsupported');
      }
      const mic = await navigator.mediaDevices.getUserMedia({
        audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true },
        video: false,
      });
      if (id !== genRef.current || !mountedRef.current) {
        stopStream(mic);
        return;
      }
      const tracks = mic.getAudioTracks();
      if (!tracks.length) {
        stopStream(mic);
        throw new Error('no-track');
      }
      for (const tr of tracks) {
        tr.enabled = false;
        tr.onended = () => {
          if (armedMicRef.current === mic) clear();
        };
      }
      armedMicRef.current = mic;
      armTimerRef.current = window.setTimeout(() => {
        if (armedMicRef.current === mic) clear();
      }, 45000);
      setPhaseSync('ready');
    } catch (err) {
      if (id !== genRef.current || !mountedRef.current) return;
      releaseArmed();
      setPhaseSync('idle');
      setFailure(err instanceof DOMException ? 'mic' : 'error');
    }
  }, [clear, releaseArmed, setPhaseSync]);

  const start = useCallback(
    async (withVideo: boolean): Promise<boolean> => {
      if (phaseRef.current !== 'idle' && phaseRef.current !== 'ready') return false;
      const id = ++genRef.current;
      window.clearTimeout(armTimerRef.current);
      setPhaseSync('permission');
      setFailure(null);
      setIsVideo(withVideo);
      setElapsed(0);
      let mic: MediaStream | null = null;
      let stream: MediaStream | null = null;
      let ctx: AudioContext | null = null;
      let gotMic = false;
      try {
        if (
          !window.MediaRecorder ||
          !window.AudioContext ||
          !navigator.mediaDevices?.getUserMedia ||
          (withVideo && !HTMLCanvasElement.prototype.captureStream)
        ) {
          throw new Error('unsupported');
        }
        const mime = pickRecorderMime(withVideo);
        if (!mime) throw new Error('no-mime');
        ctx = audioGraphRef.current?.context ?? new AudioContext();
        const resumeP = ctx.resume();
        resumeP.catch(() => {});

        mic =
          armedMicRef.current ??
          (await navigator.mediaDevices.getUserMedia({
            audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true },
            video: false,
          }));
        if (id !== genRef.current || !mountedRef.current) {
          stopStream(mic);
          if (!audioGraphRef.current) void ctx.close().catch(() => {});
          return false;
        }
        pendingMicRef.current = mic;
        armedMicRef.current = null;
        if (!mic.getAudioTracks().some((t) => t.readyState === 'live')) throw new Error('dead-mic');
        gotMic = true;
        mic.getAudioTracks().forEach((t) => {
          t.enabled = false;
        });

        await resumeP;
        if (id !== genRef.current || !mountedRef.current) {
          stopStream(mic);
          if (!audioGraphRef.current) void ctx.close().catch(() => {});
          return false;
        }

        const audioEl = audioRef.current;
        if (!audioEl) throw new Error('no-audio');
        if (!audioGraphRef.current) {
          const mediaNode = ctx.createMediaElementSource(audioEl);
          mediaNode.connect(ctx.destination);
          audioGraphRef.current = { context: ctx, media: mediaNode };
        }
        const mix = ctx.createMediaStreamDestination();
        const source = ctx.createMediaStreamSource(mic);
        const gate = ctx.createGain();
        const mediaGain = ctx.createGain();
        gate.gain.value = 0;
        mediaGain.gain.value = 0;
        source.connect(gate);
        gate.connect(mix);
        audioGraphRef.current.media.connect(mediaGain);
        mediaGain.connect(mix);

        let drawComposite: (() => void) | null = null;
        if (withVideo) {
          const stackedMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 680px)').matches;
          const outW = stackedMobile ? 540 : VIDEO_W;
          const outH = stackedMobile ? 680 : VIDEO_H;
          const canvas = document.createElement('canvas');
          canvas.width = outW;
          canvas.height = outH;
          const c2d = canvas.getContext('2d', { alpha: false });
          if (!c2d) throw new Error('no-2d');
          drawComposite = () => {
            const partnerCanvas = stageCanvasRef.current;
            const cam = cameraVideoRef.current;
            const cur = metaRef.current;
            c2d.fillStyle = '#192939';
            c2d.fillRect(0, 0, outW, outH);
            if (!cur.camera || !cam || cam.readyState < 2) {
              if (partnerCanvas && partnerCanvas.width > 0) {
                c2d.drawImage(partnerCanvas, 0, 0, outW, outH);
              }
              drawCanvasPill(c2d, cur.partnerName, 20, outH - 54);
            } else if (stackedMobile) {
              const halfH = Math.floor((outH - 2) / 2);
              // Top: practice partner
              if (partnerCanvas && partnerCanvas.width > 0) {
                c2d.drawImage(partnerCanvas, 0, 0, outW, halfH);
              }
              // Bottom: learner webcam (mirrored)
              const s = Math.max(outW / cam.videoWidth, halfH / cam.videoHeight);
              if (Number.isFinite(s)) {
                const sw = outW / s;
                const sh = halfH / s;
                c2d.save();
                c2d.translate(outW, halfH + 2);
                c2d.scale(-1, 1);
                c2d.drawImage(cam, (cam.videoWidth - sw) / 2, (cam.videoHeight - sh) * 0.44, sw, sh, 0, 0, outW, halfH);
                c2d.restore();
              }
              c2d.fillStyle = '#172b38';
              c2d.fillRect(0, halfH, outW, 2);
              drawCanvasPill(c2d, cur.partnerName, 18, halfH - 46);
              drawCanvasPill(c2d, RECORD_UI[cur.lang].mine, 18, outH - 46);
            } else {
              // Desktop side-by-side: Left = partner, Right = learner webcam
              if (partnerCanvas && partnerCanvas.width > 0) {
                c2d.drawImage(partnerCanvas, 0, 0, outW / 2, outH);
              }
              const s = Math.max(outW / 2 / cam.videoWidth, outH / cam.videoHeight);
              if (Number.isFinite(s)) {
                const sw = outW / 2 / s;
                const sh = outH / s;
                c2d.save();
                c2d.translate(outW, 0);
                c2d.scale(-1, 1);
                c2d.drawImage(cam, (cam.videoWidth - sw) / 2, (cam.videoHeight - sh) * 0.44, sw, sh, 0, 0, outW / 2, outH);
                c2d.restore();
              }
              c2d.fillStyle = '#172b38';
              c2d.fillRect(outW / 2 - 1, 0, 2, outH);
              drawCanvasPill(c2d, cur.partnerName, 22, outH - 58);
              drawCanvasPill(c2d, RECORD_UI[cur.lang].mine, outW / 2 + 22, outH - 58);
            }
          };
          drawComposite();
          stream = canvas.captureStream(24);
          mix.stream.getAudioTracks().forEach((t) => stream!.addTrack(t));
        } else {
          stream = mix.stream;
        }

        const writer = new MediaRecorder(stream, {
          mimeType: mime,
          audioBitsPerSecond: 112000,
          ...(withVideo ? { videoBitsPerSecond: 1700000 } : {}),
        });
        const recSession = {
          writer,
          tracks: stream,
          mic,
          source,
          gate,
          media: mediaGain,
          mix,
          start: performance.now(),
          timer: 0,
          frame: 0,
          video: withVideo,
        };
        sessionRef.current = recSession;
        const chunks: Blob[] = [];
        writer.ondataavailable = (ev) => {
          if (id === genRef.current && ev.data.size) chunks.push(ev.data);
        };
        writer.onerror = () => {
          if (id === genRef.current) {
            clear();
            setFailure('error');
          }
        };
        writer.onstop = async () => {
          if (id !== genRef.current || !mountedRef.current) return;
          if (!chunks.length) {
            setFailure('error');
            setPhaseSync('idle');
            return;
          }
          const rawType = (writer.mimeType || mime).split(';')[0]!;
          let blob = new Blob(chunks, { type: rawType });
          try {
            blob = await patchWebmDuration(blob, durationRef.current);
          } catch {
            /* ignore */
          }
          if (id !== genRef.current || !mountedRef.current) return;
          if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
          objectUrlRef.current = URL.createObjectURL(blob);
          const ext = rawType.includes('mp4') ? (withVideo ? 'mp4' : 'm4a') : rawType.includes('ogg') ? 'ogg' : 'webm';
          setFile({ url: objectUrlRef.current, type: rawType, ext, video: withVideo });
          setPhaseSync('idle');
        };
        mic.getAudioTracks().forEach((t) => {
          t.onended = () => {
            if (sessionRef.current === recSession) end();
          };
        });
        writer.start(500);
        pendingMicRef.current = null;
        applyGate(metaRef.current.own, metaRef.current.playing);
        if (drawComposite) {
          const pump = () => {
            if (sessionRef.current === recSession) {
              drawComposite!();
              recSession.frame = requestAnimationFrame(pump);
            }
          };
          recSession.frame = requestAnimationFrame(pump);
        }
        recSession.timer = window.setTimeout(() => {
          if (sessionRef.current === recSession) {
            end();
            setFailure('limit');
          }
        }, 600000);
        setPhaseSync('recording');
        return true;
      } catch (err) {
        stopStream(mic);
        stopStream(stream);
        if (ctx && !audioGraphRef.current && ctx.state !== 'closed') void ctx.close().catch(() => {});
        if (id !== genRef.current || !mountedRef.current) return false;
        ++genRef.current;
        releaseArmed();
        end(false);
        setPhaseSync('idle');
        const isMicDom =
          err instanceof DOMException &&
          ['NotAllowedError', 'NotFoundError', 'NotReadableError', 'OverconstrainedError'].includes(err.name);
        setFailure(!gotMic && isMicDom ? 'mic' : 'error');
        return true;
      }
    },
    [applyGate, audioRef, cameraVideoRef, clear, end, releaseArmed, setPhaseSync, stageCanvasRef]
  );

  const finish = useCallback(() => {
    if (phaseRef.current === 'recording') end();
    else if (phaseRef.current === 'ready' || phaseRef.current === 'permission') clear();
  }, [clear, end]);

  const unlock = useCallback(() => {
    const ctx = audioGraphRef.current?.context;
    if (ctx?.state === 'suspended') void ctx.resume().catch(() => {});
  }, []);

  return { arm, phase, failure, file, video: isVideo, player: playerRef, start, end, elapsed, finish, clear, gate: applyGate, unlock };
}

const LISTEN_FIRST_UI: Record<
  SupportLang,
  {
    toggle: string;
    partnerHidden: string;
    showPartner: string;
    hidePartner: string;
    slowAudio: string;
  }
> = {
  en: {
    toggle: 'Listen first (hide partner text)',
    partnerHidden: 'Listen first, then reveal if needed.',
    showPartner: 'Show transcript',
    hidePartner: 'Hide transcript',
    slowAudio: 'Audio is taking a moment to load…',
  },
  ja: {
    toggle: '音声だけで聞く（相手の文字を隠す）',
    partnerHidden: 'まずは音声だけで聞いてみましょう。',
    showPartner: '相手のセリフを見る',
    hidePartner: '相手のセリフを隠す',
    slowAudio: '音声の読み込みに少し時間がかかっています…',
  },
  ne: {
    toggle: 'पहिले सुन्नुहोस् (साथीको पाठ लुकाउनुहोस्)',
    partnerHidden: 'पहिले सुन्नुहोस्, आवश्यक परे पाठ खोल्नुहोस्।',
    showPartner: 'वाक्य हेर्नुहोस्',
    hidePartner: 'वाक्य लुकाउनुहोस्',
    slowAudio: 'अडियो लोड हुन अलिक समय लाग्दै छ…',
  },
  zh: {
    toggle: '先听后看（隐藏对方文字）',
    partnerHidden: '先听懂对方说的话，需要时再显示文字。',
    showPartner: '显示对方台词',
    hidePartner: '隐藏对方台词',
    slowAudio: '音频加载稍慢…',
  },
  ko: {
    toggle: '먼저 듣기 (상대 대사 숨기기)',
    partnerHidden: '먼저 소리만 듣고 필요하면 대사를 확인하세요.',
    showPartner: '상대 대사 보기',
    hidePartner: '상대 대사 숨기기',
    slowAudio: '오디오를 불러오는 데 시간이 걸리고 있어요…',
  },
};

interface RehearsalDraft {
  sceneId: string;
  roleIdx: number;
  hintLevel: HintLevel;
  hidePartnerText: boolean;
  turnIdx: number;
}

function rehearsalDraftKey(lessonNumber: number): string {
  return `artico.rehearsal.session.v1.${lessonNumber}`;
}

function readRehearsalDraft(lessonNumber: number, scenes: ConversationCardBlock[]): RehearsalDraft | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(rehearsalDraftKey(lessonNumber));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<RehearsalDraft>;
    const sc = scenes.find((s) => s.id === parsed.sceneId);
    if (!sc) return null;
    if (
      typeof parsed.turnIdx !== 'number' ||
      !Number.isInteger(parsed.turnIdx) ||
      parsed.turnIdx < 0 ||
      parsed.turnIdx >= sc.turns.length
    ) {
      return null;
    }
    const hintLevel: HintLevel =
      parsed.hintLevel === 'cue' || parsed.hintLevel === 'none' ? parsed.hintLevel : 'full';
    return {
      sceneId: sc.id,
      roleIdx: typeof parsed.roleIdx === 'number' && parsed.roleIdx >= 0 ? parsed.roleIdx : 1,
      hintLevel,
      hidePartnerText: parsed.hidePartnerText === true,
      turnIdx: parsed.turnIdx,
    };
  } catch {
    return null;
  }
}

function writeRehearsalDraft(lessonNumber: number, draft: RehearsalDraft | null): void {
  if (typeof window === 'undefined') return;
  try {
    const k = rehearsalDraftKey(lessonNumber);
    if (!draft) window.sessionStorage.removeItem(k);
    else window.sessionStorage.setItem(k, JSON.stringify(draft));
  } catch {
    // ignore storage errors
  }
}

export const SceneRehearsalStudio: React.FC<SceneRehearsalStudioProps> = ({
  lessonNumber,
  scenes,
  lang,
  onComplete,
}) => {
  const copy = COPY_BY_LANG[lang] ?? COPY_EN;
  const sceneCopy = SCENE_UI[lang] ?? SCENE_UI.en;
  const completeCopy = COMPLETE_UI[lang] ?? COMPLETE_UI.en;
  const studioCopy = STUDIO_UI[lang] ?? STUDIO_UI.en;
  const recCopy = RECORD_UI[lang] ?? RECORD_UI.en;
  const camCopy = CAMERA_UI[lang] ?? CAMERA_UI.en;
  const listenCopy = LISTEN_FIRST_UI[lang] ?? LISTEN_FIRST_UI.en;

  const [savedDraft] = useState<RehearsalDraft | null>(() => readRehearsalDraft(lessonNumber, scenes));
  const [studioOpen, setStudioOpen] = useState(false);
  const [expanded, setExpanded] = useState(() => {
    if (savedDraft) return true;
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.hash.split('?')[1] || '').get('rehearsal') === '1';
  });
  const [sceneId, setSceneId] = useState<string>(() => {
    if (savedDraft) return savedDraft.sceneId;
    if (typeof window === 'undefined') return scenes[0]?.id ?? '';
    return new URLSearchParams(window.location.hash.split('?')[1] || '').get('scene') || (scenes[0]?.id ?? '');
  });
  const [completions, setCompletions] = useState<Set<string>>(readCompletions);
  const [audioReady, setAudioReady] = useState(false);
  const [roleIdx, setRoleIdx] = useState(() => savedDraft?.roleIdx ?? 1);
  const [hintLevel, setHintLevel] = useState<HintLevel>(() => savedDraft?.hintLevel ?? 'full');
  const [hidePartnerText, setHidePartnerText] = useState<boolean>(() => savedDraft?.hidePartnerText ?? false);
  const [phase, setPhase] = useState<RehearsalPhase>(() => (savedDraft ? 'active' : 'setup'));
  const [turnIdx, setTurnIdx] = useState(() => savedDraft?.turnIdx ?? 0);
  const [peeking, setPeeking] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [audioStalled, setAudioStalled] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);
  const stallTimerRef = useRef<number | null>(null);

  const rootRef = useRef<HTMLElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const stageCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const studioBtnRef = useRef<HTMLButtonElement | null>(null);
  const openBtnRef = useRef<HTMLButtonElement | null>(null);
  const primaryBtnRef = useRef<HTMLButtonElement | null>(null);
  const sceneMenuRef = useRef<HTMLDetailsElement | null>(null);
  const roleMenuRef = useRef<HTMLDetailsElement | null>(null);
  const hintMenuRef = useRef<HTMLDetailsElement | null>(null);
  const playGenRef = useRef(0);
  const focusPendingRef = useRef(false);
  const playTurnAudioRef = useRef<(idx: number, activeRoleIdx: number, autoAdvance: boolean) => void>(() => {});

  const activeScene = scenes.find((s) => s.id === sceneId) ?? scenes[0]!;
  const groupKey = socialRecordingGroup(lessonNumber);

  useEffect(() => {
    let alive = true;
    setAudioReady(false);
    void loadRecordingGroup(groupKey).then(() => {
      if (alive) setAudioReady(true);
    });
    return () => {
      alive = false;
    };
  }, [groupKey]);

  const clipUrlByTurnId = useMemo(() => {
    const map = new Map<string, string | null>();
    if (!audioReady) return map;
    for (const sc of scenes) {
      for (const turn of sc.turns) {
        const clip = recordedClip(groupKey, turn.id, turn.spokenText);
        map.set(turn.id, clip?.url ?? null);
      }
    }
    return map;
  }, [audioReady, groupKey, scenes]);

  const sceneAudioStatus = (sc: ConversationCardBlock) => {
    if (!audioReady) return sceneCopy.wait;
    const count = sc.turns.filter((t) => clipUrlByTurnId.get(t.id)).length;
    return count === sc.turns.length ? '' : count ? sceneCopy.partial : sceneCopy.text;
  };

  const cast = useMemo(() => distinctCast(activeScene), [activeScene]);
  const myRole = cast[roleIdx] ?? cast[0]!;
  const currentTurn = activeScene.turns[turnIdx];
  const isMyTurn = currentTurn?.who === myRole.who;
  const partnerTurn =
    (phase === 'active' && !isMyTurn && currentTurn) ||
    [...activeScene.turns.slice(0, turnIdx)].reverse().find((t) => t.who !== myRole.who) ||
    cast.find((t) => t.who !== myRole.who) ||
    myRole;
  const currentHasAudio = Boolean(currentTurn && clipUrlByTurnId.get(currentTurn.id));

  const completionKey = `${lessonNumber}:${activeScene.id}`;
  const isCompleted = completions.has(completionKey);

  const camera = useLocalCamera(expanded && phase !== 'done');
  const splitActive = expanded && phase !== 'done' && camera.mode === 'on';
  const cameraLabel = camera.mode === 'off' ? camCopy.on : camera.mode === 'on' ? camCopy.off : camCopy.wait;

  const recorder = useRehearsalRecorder(audioRef, camera.video, stageCanvasRef, {
    partnerName: partnerTurn.who,
    own: phase === 'active' && isMyTurn,
    playing,
    camera: splitActive,
    lang,
  });

  const isRecording = recorder.phase === 'recording';
  const isArmed = recorder.phase === 'ready';
  const isPermWait = recorder.phase === 'permission';
  const hasTake = Boolean(recorder.file) || recorder.phase === 'saving';
  const formatLabel = (isRecording || hasTake ? recorder.video : splitActive) ? recCopy.video : recCopy.audio;
  const clockStr = `${Math.floor(recorder.elapsed / 60)}:${String(recorder.elapsed % 60).padStart(2, '0')}`;
  const micLive = phase === 'active' && isMyTurn && !playing;
  const partnerHiddenNow = !isMyTurn && hidePartnerText && currentHasAudio && !peeking;
  const showLineText = (!isMyTurn && !partnerHiddenNow) || (isMyTurn && (hintLevel === 'full' || peeking));

  // Persist active rehearsal turn so brief detours (Vocabulary / Home) return right to the same turn
  useEffect(() => {
    if (expanded && phase === 'active' && turnIdx > 0 && turnIdx < activeScene.turns.length) {
      writeRehearsalDraft(lessonNumber, {
        sceneId: activeScene.id,
        roleIdx,
        hintLevel,
        hidePartnerText,
        turnIdx,
      });
    } else if (phase !== 'active' || !expanded) {
      writeRehearsalDraft(lessonNumber, null);
    }
  }, [activeScene.id, activeScene.turns.length, expanded, hidePartnerText, hintLevel, lessonNumber, phase, roleIdx, turnIdx]);

  const closeMenu = (el: HTMLDetailsElement | null) => {
    if (!el) return;
    el.open = false;
    el.querySelector('summary')?.focus({ preventScroll: true });
  };

  const clearStallTimer = useCallback(() => {
    if (stallTimerRef.current !== null) {
      window.clearTimeout(stallTimerRef.current);
      stallTimerRef.current = null;
    }
    setAudioStalled(false);
  }, []);

  const stopAudio = useCallback(() => {
    ++playGenRef.current;
    clearStallTimer();
    const el = audioRef.current;
    if (el) {
      el.onended = null;
      el.onerror = null;
      el.onplaying = null;
      el.ontimeupdate = null;
      el.pause();
    }
    setPlaying(false);
  }, [clearStallTimer]);

  useEffect(() => () => stopAudio(), [stopAudio]);

  // Popover fullscreen studio mode with inert background + Escape to exit
  useLayoutEffect(() => {
    if (!studioOpen) return;
    const el = rootRef.current;
    if (!el) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const inerted: HTMLElement[] = [];
    el.setAttribute('popover', 'manual');
    try {
      (el as HTMLElement & { showPopover?: () => void }).showPopover?.();
    } catch {
      /* fallback fixed overlay */
    }
    let cur: HTMLElement | null = el;
    while (cur.parentElement && cur.parentElement !== document.documentElement) {
      const parent = cur.parentElement;
      for (const child of Array.from(parent.children)) {
        if (child !== cur && child instanceof HTMLElement && !child.inert) {
          child.inert = true;
          inerted.push(child);
        }
      }
      cur = parent;
    }
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape' && !el.querySelector('details[open]')) {
        ev.preventDefault();
        ev.stopPropagation();
        setStudioOpen(false);
      }
    };
    document.addEventListener('keydown', onKey, true);
    studioBtnRef.current?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener('keydown', onKey, true);
      for (const node of inerted) node.inert = false;
      try {
        (el as HTMLElement & { hidePopover?: () => void }).hidePopover?.();
      } catch {
        /* ignore */
      }
      el.removeAttribute('popover');
      requestAnimationFrame(() => {
        if (prevFocus?.isConnected) prevFocus.focus({ preventScroll: true });
      });
    };
  }, [studioOpen]);

  // Close open dropdowns on outside pointer/focus
  useEffect(() => {
    if (!expanded) return;
    const closeOnOutside = (ev: Event) => {
      const target = ev.target as Node | null;
      for (const menu of [sceneMenuRef.current, roleMenuRef.current, hintMenuRef.current]) {
        if (menu?.open && target && !menu.contains(target)) menu.open = false;
      }
    };
    document.addEventListener('pointerdown', closeOnOutside);
    document.addEventListener('focusin', closeOnOutside);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutside);
      document.removeEventListener('focusin', closeOnOutside);
    };
  }, [expanded]);

  useEffect(() => {
    if (!focusPendingRef.current) return;
    focusPendingRef.current = false;
    const target = expanded
      ? phase === 'setup'
        ? sceneMenuRef.current?.querySelector('summary')
        : primaryBtnRef.current
      : openBtnRef.current;
    (target as HTMLElement | null)?.focus({ preventScroll: true });
  }, [expanded, phase, turnIdx, activeScene.id]);

  const stopMediaAndCamera = () => {
    recorder.clear();
    camera.stop();
  };

  const resetToSetup = () => {
    stopMediaAndCamera();
    stopAudio();
    setTurnIdx(0);
    setPeeking(false);
    setAudioFailed(false);
    focusPendingRef.current = true;
    setPhase('setup');
  };

  const advanceToTurn = useCallback(
    (nextIdx: number, activeRoleIdx: number, focusNext = false) => {
      recorder.gate(false);
      setTurnIdx(nextIdx);
      setPeeking(false);
      setAudioFailed(false);
      if (focusNext) focusPendingRef.current = true;
      if (nextIdx >= activeScene.turns.length) {
        stopAudio();
        recorder.finish();
        camera.stop();
        setPhase('done');
        onComplete?.(lessonNumber);
        return;
      }
      const nextTurn = activeScene.turns[nextIdx]!;
      const partnerSpeaks = nextTurn.who !== (cast[activeRoleIdx]?.who ?? cast[0]?.who);
      if (partnerSpeaks && clipUrlByTurnId.get(nextTurn.id)) {
        playTurnAudioRef.current(nextIdx, activeRoleIdx, true);
      } else {
        stopAudio();
      }
    },
    [activeScene.turns, camera, cast, clipUrlByTurnId, lessonNumber, onComplete, recorder, stopAudio]
  );

  const playTurnAudio = useCallback(
    (idx: number, activeRoleIdx: number, autoAdvance: boolean) => {
      stopAudio();
      recorder.unlock();
      stopSpeech();
      const turn = activeScene.turns[idx];
      const url = turn ? clipUrlByTurnId.get(turn.id) : null;
      if (turn) {
        recorder.gate(turn.who === (cast[activeRoleIdx]?.who ?? cast[0]?.who), true);
      }
      const el = audioRef.current;
      if (!el || !url) {
        setAudioFailed(true);
        return;
      }
      const gen = playGenRef.current;
      setAudioFailed(false);
      clearStallTimer();
      // Same-origin protected `/api/artico/media/...` endpoints require the HttpOnly session cookie!
      el.crossOrigin = url.startsWith('/api/') ? 'use-credentials' : 'anonymous';
      el.src = url;
      const onErr = () => {
        if (playGenRef.current === gen) {
          stopAudio();
          setAudioFailed(true);
        }
      };
      const markFlowing = () => {
        if (playGenRef.current === gen) clearStallTimer();
      };
      el.onplaying = markFlowing;
      el.ontimeupdate = markFlowing;
      el.onended = () => {
        if (playGenRef.current === gen) {
          stopAudio();
          if (autoAdvance) {
            advanceToTurn(idx + 1, activeRoleIdx, Boolean(primaryBtnRef.current && document.activeElement === primaryBtnRef.current));
          }
        }
      };
      el.onerror = onErr;
      setPlaying(true);
      stallTimerRef.current = window.setTimeout(() => {
        if (playGenRef.current === gen) {
          setAudioStalled(true);
        }
      }, 3500);
      void el.play().catch(onErr);
    },
    [activeScene.turns, advanceToTurn, cast, clearStallTimer, clipUrlByTurnId, recorder, stopAudio]
  );
  playTurnAudioRef.current = playTurnAudio;

  const handleBegin = async () => {
    stopSpeech();
    if (recorder.phase === 'permission') {
      recorder.clear();
    } else if (recorder.phase === 'ready') {
      const ok = await recorder.start(splitActive);
      if (!ok) return;
    }
    setPhase('active');
    focusPendingRef.current = true;
    advanceToTurn(0, roleIdx);
  };

  const handleRecordSwitch = () => {
    if (isRecording) recorder.end();
    else if (isArmed || isPermWait) recorder.clear();
    else if (phase === 'setup') void recorder.arm();
    else if (phase === 'active') void recorder.start(splitActive);
  };

  const handleSelectScene = (nextId: string) => {
    closeMenu(sceneMenuRef.current);
    if (nextId === activeScene.id) return;
    resetToSetup();
    if (audioRef.current) {
      audioRef.current.removeAttribute('src');
      audioRef.current.load();
    }
    setRoleIdx(1);
    setSceneId(nextId);
  };

  const handleSelectRole = (nextIdx: number) => {
    closeMenu(roleMenuRef.current);
    if (nextIdx === roleIdx) return;
    stopMediaAndCamera();
    stopAudio();
    setRoleIdx(nextIdx);
    setTurnIdx(0);
    setPeeking(false);
    setAudioFailed(false);
    setPhase('setup');
  };

  const handleMarkDone = () => {
    if (phase !== 'done' || isCompleted) return;
    const next = new Set([...readCompletions(), ...completions, completionKey]);
    try {
      localStorage.setItem(COMPLETIONS_STORAGE_KEY, JSON.stringify([...next]));
    } catch {
      /* ignore */
    }
    setCompletions(next);
    onComplete?.(lessonNumber);
  };

  const radioProps = (idx: number, selected: boolean, count: number, onPick: (i: number) => void) => ({
    type: 'button' as const,
    role: 'radio' as const,
    'aria-checked': selected,
    tabIndex: selected ? 0 : -1,
    onClick: () => onPick(idx),
    onKeyDown: (ev: React.KeyboardEvent) => {
      const delta = ['ArrowDown', 'ArrowRight'].includes(ev.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(ev.key) ? -1 : 0;
      if (delta) {
        ev.preventDefault();
        onPick((idx + delta + count) % count);
      }
    },
  });

  if (!scenes.length) return null;

  const recordRow = (
    <div className="sr-record-line">
      <button
        type="button"
        role="switch"
        className="sr-record-action"
        aria-checked={isArmed || isPermWait || isRecording}
        aria-describedby="sr-record-mode"
        onClick={handleRecordSwitch}
        disabled={hasTake || (camera.mode === 'pending' && !isPermWait && !isArmed && !isRecording)}
      >
        <span className="sr-record-switch" aria-hidden="true" />
        <span className="sr-record-label">{recCopy.record}</span>
      </button>
      <span id="sr-record-mode" className="sr-record-format" data-empty={!(isRecording || hasTake || isArmed || isPermWait)}>
        {isPermWait ? (
          recCopy.pendingHint
        ) : isArmed ? (
          recCopy.startHint
        ) : isRecording ? (
          <>
            <b className="sr-recording-status">REC</b>
            <time>{clockStr}</time>
            <small>{formatLabel}</small>
            {!micLive && <span className="sr-visually-hidden">{recCopy.micPaused}</span>}
          </>
        ) : hasTake ? (
          recCopy.saved
        ) : (
          formatLabel
        )}
      </span>
      {recorder.failure && (
        <span className="sr-record-error" role="status">
          {recCopy[recorder.failure]}
        </span>
      )}
    </div>
  );

  return (
    <section
      id="scene-rehearsal"
      className="sr prac-picker-card"
      ref={rootRef}
      aria-labelledby="sr-heading"
      lang={lang}
      data-studio={studioOpen}
      role={studioOpen ? 'dialog' : undefined}
      aria-modal={studioOpen || undefined}
    >
      <header className="sr-header prac-picker-header" data-open={expanded}>
        <div className="sr-heading-wrap prac-picker-title-wrap">
          <div>
            <h2 id="sr-heading">{copy.heading}</h2>
            {!expanded && <p>{copy.intro}</p>}
          </div>
        </div>

        {expanded ? (
          <div className="sr-navigation">
            <button
              type="button"
              className="sr-studio-toggle sr-low"
              ref={studioBtnRef}
              aria-pressed={studioOpen}
              onClick={() => setStudioOpen((v) => !v)}
            >
              <StudioIcon kind={studioOpen ? 'close' : 'stage'} />
              {studioOpen ? studioCopy.back : studioCopy.enter}
            </button>
            {phase !== 'setup' && (
              <button
                type="button"
                className="sr-square"
                aria-label={copy.reset}
                title={copy.reset}
                onClick={resetToSetup}
              >
                <StudioIcon kind="reset" />
              </button>
            )}
            {!studioOpen && (
              <button
                type="button"
                className="sr-square"
                aria-label={copy.close}
                title={copy.close}
                onClick={() => {
                  resetToSetup();
                  setExpanded(false);
                }}
              >
                <StudioIcon kind="close" />
              </button>
            )}
          </div>
        ) : (
          <button
            type="button"
            className="sr-main ip-primary prac-start-btn"
            ref={openBtnRef}
            onClick={() => {
              focusPendingRef.current = true;
              setExpanded(true);
            }}
            aria-expanded={false}
          >
            {copy.open}
            <StudioIcon kind="arrow" />
          </button>
        )}
      </header>

      <audio ref={audioRef} preload="none" className="sr-audio" aria-hidden="true" />

      {expanded && (
        <div className="sr-body">
          <details
            className="sr-scenes"
            ref={sceneMenuRef}
            onKeyDown={(ev) => {
              if (ev.key === 'Escape') closeMenu(sceneMenuRef.current);
            }}
          >
            <summary aria-label={`${sceneCopy.choose}: ${resolveText(activeScene.title, lang)}`}>
              <span className="sr-number">
                {sceneCopy.scene} {scenes.indexOf(activeScene) + 1}
              </span>
              <b>{shortSceneTitle(activeScene, lang)}</b>
            </summary>
            <div className="sr-field" role="radiogroup" aria-label={sceneCopy.choose}>
              {scenes.map((sc, idx) => {
                const status = sceneAudioStatus(sc);
                return (
                  <button
                    key={sc.id}
                    className="sr-option sr-scene-option"
                    data-id={sc.id}
                    {...radioProps(idx, sc.id === activeScene.id, scenes.length, (i) => handleSelectScene(scenes[i]!.id))}
                  >
                    <span className="sr-scene-card">
                      <span className="sr-scene-idx" aria-hidden="true">
                        {idx + 1}
                      </span>
                      <span className="sr-scene-copy">
                        <span className="sr-scene-top">
                          <b>{resolveText(sc.title, lang)}</b>
                          {completions.has(`${lessonNumber}:${sc.id}`) && (
                            <span className="sr-scene-complete">
                              <StudioIcon kind="check" />
                              {completeCopy.badge}
                            </span>
                          )}
                        </span>
                        <small>
                          <span lang="en">{distinctCast(sc).map((t) => t.who).join(' · ')}</span>
                          {status ? ` · ${status}` : ''}
                        </small>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </details>

          <div className="sr-picture" data-split={splitActive}>
            {phase === 'done' && recorder.file?.video ? (
              <video
                className="sr-stage sr-rehearsal-video"
                ref={(el) => {
                  recorder.player.current = el;
                }}
                src={recorder.file.url}
                controls
                playsInline
                preload="auto"
                aria-label={recCopy.review}
              />
            ) : (
              <RehearsalPartnerStage
                scene={activeScene}
                partner={phase === 'done' ? activeScene.turns[0]! : partnerTurn}
                turnIndex={phase === 'active' ? turnIdx : 0}
                turnId={currentTurn?.id}
                lang={lang}
                speaking={phase === 'active' && playing && !isMyTurn}
                split={splitActive}
                audioRef={audioRef}
                stageCanvasRef={stageCanvasRef}
              />
            )}

            {phase !== 'done' && (
              <>
                <figure className="sr-self-panel" hidden={!splitActive}>
                  <video
                    ref={camera.video}
                    className="sr-selfie"
                    autoPlay
                    playsInline
                    muted
                    aria-label={camCopy.self}
                  />
                  <figcaption className="sr-partner">{recCopy.mine}</figcaption>
                </figure>
                <button
                  type="button"
                  className="sr-camera"
                  aria-pressed={camera.mode === 'on'}
                  aria-label={cameraLabel}
                  aria-describedby="sr-camera-private"
                  title={cameraLabel}
                  onClick={() => void camera.toggle()}
                >
                  <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 5h11v10H2zM13 9l5-3v8l-5-3" />
                    {camera.mode === 'off' && <path d="M2 2l16 16" strokeLinecap="round" />}
                  </svg>
                  {camera.mode === 'pending' && <span aria-hidden="true" className="sr-camera-wait" />}
                </button>
                <span className="sr-visually-hidden" id="sr-camera-private">
                  {isRecording && !recorder.video ? recCopy.next : camCopy.private}
                </span>
                {camera.error && (
                  <p className="sr-camera-error" role="status">
                    {camCopy.error}
                  </p>
                )}
                {!camera.error && isRecording && !recorder.video && splitActive && (
                  <p className="sr-camera-error" role="status">
                    {recCopy.next}
                  </p>
                )}
              </>
            )}
          </div>

          <div className="sr-console">
            <details
              className="sr-select sr-role-select"
              ref={roleMenuRef}
              onToggle={(ev) => {
                if (ev.currentTarget.open && hintMenuRef.current) hintMenuRef.current.open = false;
              }}
              onKeyDown={(ev) => {
                if (ev.key === 'Escape') closeMenu(roleMenuRef.current);
              }}
            >
              <summary aria-label={`${copy.role}: ${myRole.who}`}>
                <span className="sr-role-label">{copy.role}</span>
                <RoleAvatar person={myRole} />
                <b lang="en">{myRole.who}</b>
              </summary>
              <fieldset className="sr-field" aria-label={copy.role}>
                <legend>{copy.role}</legend>
                <div className="sr-roles" data-count={cast.length} role="radiogroup" aria-label={copy.role}>
                  {cast.map((person, idx) => (
                    <button
                      key={person.who}
                      className="sr-option sr-role"
                      aria-label={person.who}
                      title={person.who}
                      aria-describedby={phase === 'active' ? 'sr-switch-info' : undefined}
                      {...radioProps(idx, idx === roleIdx, cast.length, handleSelectRole)}
                    >
                      <span className="sr-role-name">
                        <RoleAvatar person={person} />
                        <b lang="en">{person.who}</b>
                      </span>
                    </button>
                  ))}
                </div>
                {phase === 'active' && (
                  <span className="sr-visually-hidden" id="sr-switch-info">
                    {copy.switches}
                  </span>
                )}
              </fieldset>
            </details>

            <details
              className="sr-select"
              ref={hintMenuRef}
              onToggle={(ev) => {
                if (ev.currentTarget.open && roleMenuRef.current) roleMenuRef.current.open = false;
              }}
              onKeyDown={(ev) => {
                if (ev.key === 'Escape') closeMenu(hintMenuRef.current);
              }}
            >
              <summary>
                <span>{copy.hints}:</span> <b>{copy[hintLevel]}</b>
              </summary>
              <fieldset className="sr-field">
                <legend>{copy.hints}</legend>
                <div className="sr-hints" role="radiogroup" aria-label={copy.hints}>
                  {HINT_LEVELS.map((level, idx) => (
                    <button
                      key={level}
                      className="sr-option sr-hint"
                      {...radioProps(idx, hintLevel === level, HINT_LEVELS.length, (i) => {
                        if (isMyTurn) stopAudio();
                        setHintLevel(HINT_LEVELS[i]!);
                        setPeeking(false);
                        closeMenu(hintMenuRef.current);
                      })}
                    >
                      <span>{copy[level]}</span>
                    </button>
                  ))}
                </div>
                <label className="sr-listen-first-toggle">
                  <input
                    type="checkbox"
                    checked={hidePartnerText}
                    onChange={(e) => {
                      setHidePartnerText(e.target.checked);
                      setPeeking(false);
                    }}
                  />
                  <span>{listenCopy.toggle}</span>
                </label>
              </fieldset>
            </details>

            {phase === 'setup' && (
              <div className="sr-work">
                <div className="sr-setup-text">
                  <p>
                    {activeScene.id === 'l1-conv-1'
                      ? roleIdx === 0
                        ? copy.startFirst
                        : copy.startSecond
                      : roleIdx === 0
                        ? sceneCopy.firstWith(partnerTurn.who)
                        : sceneCopy.replyTo(partnerTurn.who)}
                    {sceneAudioStatus(activeScene) && (
                      <span className="sr-availability"> · {sceneAudioStatus(activeScene)}</span>
                    )}
                  </p>
                  {recordRow}
                </div>
                <button
                  ref={primaryBtnRef}
                  type="button"
                  className="sr-main ip-primary prac-start-btn"
                  disabled={!audioReady || camera.mode === 'pending'}
                  onClick={() => void handleBegin()}
                >
                  {recorder.phase === 'permission' ? recCopy.skip : copy.begin}
                  <StudioIcon kind="arrow" />
                </button>
              </div>
            )}

            {phase === 'active' && currentTurn && (
              <div className="sr-work sr-active">
                <div className="sr-turn" aria-live="polite" aria-atomic="true">
                  <div className="sr-turn-kicker">
                    <span className={isMyTurn ? 'sr-yours' : ''}>
                      {isMyTurn ? copy.your : currentHasAudio ? copy.their : sceneCopy.read}
                    </span>
                    <span lang="en">{currentTurn.who}</span>
                    <span>
                      {turnIdx + 1} / {activeScene.turns.length}
                    </span>
                  </div>
                  {showLineText ? (
                    <p className="sr-line" lang="en">
                      {currentTurn.en.replace(/'/g, '’')}
                    </p>
                  ) : !isMyTurn ? (
                    <p className="sr-silent">{listenCopy.partnerHidden}</p>
                  ) : hintLevel === 'cue' ? (
                    <ul className="sr-cues" lang="en">
                      {cueWordsForTurn(currentTurn).map((word) => (
                        <li key={word}>{word}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="sr-silent">{copy.hidden}</p>
                  )}
                </div>

                {isMyTurn && (
                  <>
                    <div className="sr-tools">
                      {hintLevel !== 'full' && (
                        <button
                          type="button"
                          className="sr-low"
                          aria-expanded={peeking}
                          title={copy.peek}
                          onClick={() => {
                            if (peeking) stopAudio();
                            setPeeking((v) => !v);
                          }}
                        >
                          {peeking ? copy.hide : copy.reveal}
                        </button>
                      )}
                      {showLineText && currentHasAudio && (
                        <button
                          type="button"
                          className="sr-low"
                          onClick={() => (playing ? stopAudio() : playTurnAudio(turnIdx, roleIdx, false))}
                        >
                          <StudioIcon kind={playing ? 'stop' : 'audio'} />
                          <span>{playing ? copy.stop : copy.model}</span>
                        </button>
                      )}
                    </div>
                    <button
                      ref={primaryBtnRef}
                      type="button"
                      className="sr-main ip-primary prac-start-btn"
                      onClick={() => advanceToTurn(turnIdx + 1, roleIdx, true)}
                    >
                      {copy.advance}
                      <StudioIcon kind="arrow" />
                    </button>
                  </>
                )}

                {!isMyTurn && !currentHasAudio && (
                  <button
                    ref={primaryBtnRef}
                    type="button"
                    className="sr-main ip-primary prac-start-btn"
                    onClick={() => advanceToTurn(turnIdx + 1, roleIdx, true)}
                  >
                    {sceneCopy.more}
                    <StudioIcon kind="arrow" />
                  </button>
                )}

                {!isMyTurn && currentHasAudio && (
                  <>
                    <div className="sr-tools">
                      {hidePartnerText && (
                        <button
                          type="button"
                          className="sr-low"
                          aria-expanded={peeking}
                          onClick={() => setPeeking((v) => !v)}
                        >
                          {peeking ? listenCopy.hidePartner : listenCopy.showPartner}
                        </button>
                      )}
                      {(!playing || audioStalled) && (
                        <button
                          type="button"
                          className="sr-low"
                          onClick={() => {
                            stopAudio();
                            advanceToTurn(turnIdx + 1, roleIdx, true);
                          }}
                        >
                          {copy.skip}
                        </button>
                      )}
                    </div>
                    <button
                      ref={primaryBtnRef}
                      type="button"
                      className="sr-main ip-primary prac-start-btn"
                      onClick={() => (playing ? stopAudio() : playTurnAudio(turnIdx, roleIdx, true))}
                    >
                      <StudioIcon kind={playing ? 'stop' : 'audio'} />
                      {playing ? copy.stop : copy.replay}
                    </button>
                  </>
                )}

                {audioStalled && playing && (
                  <p className="sr-error" role="status">
                    {listenCopy.slowAudio}
                  </p>
                )}

                {audioFailed && (
                  <p className="sr-error" role="status">
                    {copy.offline}
                  </p>
                )}

                {recordRow}
              </div>
            )}

            {phase === 'done' && (
              <div className="sr-work sr-done">
                <div className="sr-end">
                  <h4 className="sr-completion-note" aria-live="polite">
                    {isCompleted && <StudioIcon kind="check" />}
                    {isCompleted ? completeCopy.marked : completeCopy.ready}
                  </h4>
                  {!recorder.file?.video && recorder.file && (
                    <audio
                      className="sr-rehearsal-audio"
                      ref={(el) => {
                        recorder.player.current = el;
                      }}
                      src={recorder.file.url}
                      controls
                      preload="auto"
                      aria-label={recCopy.review}
                    />
                  )}
                  {recorder.file && (
                    <div className="sr-review">
                      <a
                        className="sr-movie"
                        href={recorder.file.url}
                        download={`artico-${activeScene.id}.${recorder.file.ext}`}
                      >
                        {recCopy.download}
                      </a>
                      <button type="button" className="sr-low" onClick={recorder.clear}>
                        {recCopy.clear}
                      </button>
                    </div>
                  )}
                  {recorder.phase === 'saving' && <p role="status">{recCopy.busy}</p>}
                  {recorder.failure && <p role="status">{recCopy[recorder.failure]}</p>}
                  {!recorder.file && !recorder.failure && recorder.phase !== 'saving' && <p>{copy.done}</p>}
                </div>

                <button
                  ref={primaryBtnRef}
                  type="button"
                  className="sr-main ip-primary prac-start-btn"
                  onClick={isCompleted ? resetToSetup : handleMarkDone}
                >
                  {isCompleted ? completeCopy.again : completeCopy.mark}
                  <StudioIcon kind={isCompleted ? 'reset' : 'check'} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
