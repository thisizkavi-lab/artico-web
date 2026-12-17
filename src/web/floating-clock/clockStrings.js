const rows = {
  title: ['Floating clock', 'フローティング時計', '움직이는 시계', 'फ्लोटिङ घडी', '悬浮时钟'],
  show: ['Show floating clock', '時計を表示', '시계 표시', 'घडी देखाउनुहोस्', '显示悬浮时钟'],
  face: ['Clock face', '時計の表示形式', '시계 모양', 'घडीको रूप', '时钟样式'],
  digital: ['Digital', 'デジタル', '디지털', 'डिजिटल', '数字'],
  analogue: ['Analogue', 'アナログ', '아날로그', 'एनालग', '指针'],
  sound: ['Chime when time is up', '時間になったら音を鳴らす', '시간이 끝나면 소리 울리기', 'समय सकिँदा धुन बजाउनुहोस्', '计时结束时播放提示音'],
  settingsHint: [
    'Drag to move it. Hide it here anytime.',
    'ドラッグで移動。ここからいつでも非表示にできます。',
    '끌어서 옮길 수 있어요. 여기에서 언제든 숨길 수 있어요.',
    'तान्दै सार्नुहोस्। यहाँबाट जुनसुकै बेला लुकाउन सक्नुहुन्छ।',
    '拖动即可移动，也可随时在此隐藏。',
  ],
  move: ['Move clock with arrow keys', '矢印キーで時計を移動', '방향키로 시계 옮기기', 'तीर कुञ्जीले घडी सार्नुहोस्', '用方向键移动时钟'],
  open: ['Open floating clock', '時計を開く', '시계 펼치기', 'घडी खोल्नुहोस्', '展开悬浮时钟'],
  collapse: ['Minimize clock', '時計を最小化', '시계 최소화', 'घडी सानो बनाउनुहोस्', '最小化时钟'],
  hide: ['Hide clock', '時計を非表示', '시계 숨기기', 'घडी लुकाउनुहोस्', '隐藏时钟'],
  cancelRun: ['Hide and stop timer', '時計を隠してタイマーを停止', '시계를 숨기고 타이머 정지', 'घडी लुकाएर टाइमर रोक्नुहोस्', '隐藏时钟并停止计时'],
  now: ['Local time', '現在時刻', '현재 시각', 'स्थानीय समय', '当前时间'],
  timer: ['Timer', 'タイマー', '타이머', 'टाइमर', '计时器'],
  duration: ['Timer duration', 'タイマーの長さ', '타이머 길이', 'टाइमरको अवधि', '计时时长'],
  adjust: ['Custom duration', '時間を指定', '시간 직접 설정', 'आफ्नो अवधि', '自定义时长'],
  minutes: ['Minutes', '分', '분', 'मिनेट', '分'],
  seconds: ['Seconds', '秒', '초', 'सेकेन्ड', '秒'],
  shortMin: ['min', '分', '분', 'मि.', '分'],
  start: ['Start', '開始', '시작', 'सुरु', '开始'],
  pause: ['Pause', '一時停止', '일시 정지', 'रोक्नुहोस्', '暂停'],
  resume: ['Resume', '再開', '계속', 'जारी राख्नुहोस्', '继续'],
  reset: ['Reset', 'リセット', '초기화', 'रिसेट', '重置'],
  done: ["Time’s up.", '時間になりました。', '시간이 다 됐어요.', 'समय सकियो।', '时间到。'],
  remaining: ['Time remaining', '残り時間', '남은 시간', 'बाँकी समय', '剩余时间'],
  paused: ['Paused', '一時停止中', '일시 정지됨', 'रोकिएको छ', '已暂停'],
  invalid: [
    'Enter a time from 1 second to 99 minutes 59 seconds.',
    '1秒から99分59秒までの時間を入力してください。',
    '1초에서 99분 59초 사이로 입력하세요.',
    '१ सेकेन्डदेखि ९९ मिनेट ५९ सेकेन्डसम्मको समय हाल्नुहोस्।',
    '请输入 1 秒至 99 分 59 秒的时长。',
  ],
  tabOnly: [
    'Runs in this tab only. Reloading or hiding the clock stops the timer.',
    'このタブ内で動きます。再読み込みや時計を非表示にすると停止します。',
    '이 탭에서만 실행돼요. 새로 고침하거나 시계를 숨기면 멈춰요.',
    'यो ट्याबमा मात्र चल्छ। पाना फेरि लोड गर्दा वा घडी लुकाउँदा रोकिन्छ।',
    '仅在此标签页运行。刷新页面或隐藏时钟会停止计时。',
  ],
}

const languages = ['en', 'ja', 'ko', 'ne', 'zh']
const locales = { en: 'en', ja: 'ja-JP', ko: 'ko-KR', ne: 'ne-NP', zh: 'zh-CN' }

export function clockCopy(language) {
  const index = Math.max(0, languages.indexOf(language))
  return Object.fromEntries(Object.entries(rows).map(([key, values]) => [key, values[index]]))
}

export function clockFormat(language) {
  const locale = locales[language] || locales.en
  const clock = new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' })
  const number = new Intl.NumberFormat(locale, { useGrouping: false })
  const padded = new Intl.NumberFormat(locale, { useGrouping: false, minimumIntegerDigits: 2 })
  return {
    time: date => clock.format(date),
    number: n => number.format(n),
    countdown: secs => padded.format(Math.floor(secs / 60)) + ':' + padded.format(secs % 60),
  }
}
