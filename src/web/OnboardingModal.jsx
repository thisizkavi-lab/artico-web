import { useEffect, useRef, useState } from 'react'
import { useLanguage } from './Language'
import { PersonAvatar } from './social-fluency/components/PersonAvatar'
import HomeDeskArtwork from './HomeDeskArtwork'
import Glyph from './Glyph'
import { isArticoIOS, setIOSChromeHidden, triggerIOSHaptic } from './iosCourseHost'
import './onboarding-modal.css'

const BASE_URL = import.meta.env?.BASE_URL ?? '/'

const LANGUAGE_CHOICES = [
  { id: 'en', native: 'English', sub: 'Learn completely in English' },
  { id: 'ja', native: '日本語', sub: 'Japanese' },
  { id: 'ne', native: 'नेपाली', sub: 'Nepali' },
  { id: 'zh', native: '中文', sub: 'Chinese' },
  { id: 'ko', native: '한국어', sub: 'Korean' },
]

const THEME_SWATCHES = [
  { id: 'paper', canvas: '#f6f4ef', sheet: '#ffffff', ink: '#18202c', accent: '#2255cc' },
  { id: 'mist', canvas: '#e9f0fa', sheet: '#fafcff', ink: '#141b28', accent: '#1d4ed8' },
  { id: 'sage', canvas: '#e8f1eb', sheet: '#f9fcf9', ink: '#14201c', accent: '#156b58' },
  { id: 'sand', canvas: '#f0e6d5', sheet: '#fdfaf3', ink: '#1e1914', accent: '#9a4622' },
  { id: 'lilac', canvas: '#eee7f6', sheet: '#fcfaff', ink: '#1b1625', accent: '#683ea3' },
  { id: 'ink', canvas: '#111620', sheet: '#1b2232', ink: '#f2f5fb', accent: '#8eb2ff' },
]

const COPY = {
  en: {
    stepLabel: (s) => `Step ${s} of 4`,
    langTitle: 'Which language do you speak?',
    langSub: 'Pick your language for explanations and hints while you learn English.',
    voiceTitle: 'Choose your primary voice',
    voiceSub: 'Tap either voice to hear a quick hello. Your partner in conversations will use the opposite voice.',
    femaleTitle: 'Female voice',
    femaleSub: 'Primary speaker · Partner uses Male',
    maleTitle: 'Male voice',
    maleSub: 'Primary speaker · Partner uses Female',
    tapToHear: 'Listen',
    playing: 'Playing…',
    themeTitle: 'Pick your study theme',
    themeSub: 'Tap any theme to preview how artico looks right away.',
    themes: { paper: 'Paper', mist: 'Mist', sage: 'Sage', sand: 'Sand', lilac: 'Lilac', ink: 'Ink (Dark)' },
    doneTitle: 'You’re all set!',
    doneSub: 'Your workspace is ready. You can always change your language, primary voice, or theme later in Settings (Account).',
    summaryLang: 'Language',
    summaryVoice: 'Primary voice',
    summaryTheme: 'Theme',
    nextStepLabel: 'Recommended first step',
    orientationTitle: 'Start with Orientation',
    orientationSub: 'Take a 2-minute tour of how artico works and find your best starting point.',
    startOrientation: 'Start Orientation',
    exploreHome: 'Or explore Home first',
    back: 'Back',
    next: 'Continue',
    finish: 'Start learning',
  },
  ja: {
    stepLabel: (s) => `ステップ ${s} / 4`,
    langTitle: 'ふだん使う言語を選んでください',
    langSub: '英語を学ぶときの解説やヒントを表示する言語を選びます。',
    voiceTitle: 'メインの音声を選んでください',
    voiceSub: 'タップすると実際の声が流れます。会話の相手役にはもう一方の声が使われます。',
    femaleTitle: '女性の声',
    femaleSub: 'あなたの声 · 相手役は男性',
    maleTitle: '男性の声',
    maleSub: 'あなたの声 · 相手役は女性',
    tapToHear: '声を聞く',
    playing: '再生中…',
    themeTitle: '好みのテーマを選んでください',
    themeSub: 'タップすると画面の見た目がその場で切り替わります。',
    themes: { paper: 'ペーパー', mist: 'ミスト', sage: 'セージ', sand: 'サンド', lilac: 'ライラック', ink: 'インク（ダーク）' },
    doneTitle: '準備ができました！',
    doneSub: 'これで学習をはじめられます。言語・音声・テーマは、あとからいつでも「アカウント（設定）」で変更できます。',
    summaryLang: '解説言語',
    summaryVoice: 'メイン音声',
    summaryTheme: 'テーマ',
    nextStepLabel: 'はじめての方におすすめ',
    orientationTitle: 'まずはオリエンテーションから',
    orientationSub: 'artico の進め方と、あなたに合ったスタート地点を2分で確認しましょう。',
    startOrientation: 'オリエンテーションをはじめる',
    exploreHome: 'またはホームを先に見る',
    back: '戻る',
    next: '次へ',
    finish: '学習をはじめる',
  },
  ne: {
    stepLabel: (s) => `चरण ${s} / ४`,
    langTitle: 'तपाईं कुन भाषा बोल्नुहुन्छ?',
    langSub: 'अङ्ग्रेजी सिक्दा व्याख्या र सुझाव कुन भाषामा हेर्ने छान्नुहोस्।',
    voiceTitle: 'आफ्नो मुख्य आवाज छान्नुहोस्',
    voiceSub: 'आवाज सुन्न ट्याप गर्नुहोस्। संवादमा अर्को पात्रको आवाज विपरीत हुनेछ।',
    femaleTitle: 'महिला आवाज',
    femaleSub: 'मुख्य वक्ता · अर्को पात्र पुरुष',
    maleTitle: 'पुरुष आवाज',
    maleSub: 'मुख्य वक्ता · अर्को पात्र महिला',
    tapToHear: 'सुन्नुहोस्',
    playing: 'बज्दैछ…',
    themeTitle: 'आफ्नो थिम छान्नुहोस्',
    themeSub: 'थिममा ट्याप गरेर तुरुन्तै रूप हेर्नुहोस्।',
    themes: { paper: 'पेपर', mist: 'मिस्ट', sage: 'सेज', sand: 'स्यान्ड', lilac: 'लाइल्याक', ink: 'इङ्क (डार्क)' },
    doneTitle: 'तपाईं तयार हुनुभयो!',
    doneSub: 'अब सुरु गर्न सकिन्छ। तपाईंले भाषा, आवाज वा थिम पछि जहिले पनि सेटिङ (Account) बाट बदल्न सक्नुहुन्छ।',
    summaryLang: 'भाषा',
    summaryVoice: 'मुख्य आवाज',
    summaryTheme: 'थिम',
    nextStepLabel: 'पहिलोपटकको लागि सिफारिस',
    orientationTitle: 'ओरिएन्टेसनबाट सुरु गर्नुहोस्',
    orientationSub: 'artico कसरी काम गर्छ र तपाईंको सही सुरुवात कहाँबाट गर्ने २ मिनेटमा बुझ्नुहोस्।',
    startOrientation: 'ओरिएन्टेसन सुरु गर्नुहोस्',
    exploreHome: 'वा पहिले होम हेर्नुहोस्',
    back: 'पछाडि',
    next: 'अगाडि बढ्नुहोस्',
    finish: 'सिक्न सुरु गर्नुहोस्',
  },
  zh: {
    stepLabel: (s) => `第 ${s} / 4 步`,
    langTitle: '请选择你的母语',
    langSub: '在这里学习英语时，我们会用你选择的语言显示讲解与提示。',
    voiceTitle: '选择你的主讲声音',
    voiceSub: '点击即可试听真实声音。对话练习中的另一位角色会自动使用另一声音。',
    femaleTitle: '女声',
    femaleSub: '主讲声音 · 对话搭档为男声',
    maleTitle: '男声',
    maleSub: '主讲声音 · 对话搭档为女声',
    tapToHear: '试听',
    playing: '正在播放…',
    themeTitle: '选择你喜欢的主题',
    themeSub: '点击任意主题，立即实时预览界面风格。',
    themes: { paper: '纸感白', mist: '薄雾蓝', sage: '鼠尾草绿', sand: '暖沙色', lilac: '淡丁香', ink: '墨夜（深色）' },
    doneTitle: '全部准备就绪！',
    doneSub: '你现在可以开始学习了。语言、主讲声音和主题随时都可以在「账户设置」中更改。',
    summaryLang: '讲解语言',
    summaryVoice: '主讲声音',
    summaryTheme: '界面主题',
    nextStepLabel: '新用户推荐第一步',
    orientationTitle: '从入门导览开始',
    orientationSub: '花 2 分钟了解 artico 的学习方式，并找到最适合你的起点。',
    startOrientation: '开始入门导览',
    exploreHome: '或先逛逛主页',
    back: '上一步',
    next: '继续',
    finish: '开始学习',
  },
  ko: {
    stepLabel: (s) => `${s} / 4단계`,
    langTitle: '주로 사용하는 언어를 선택해 주세요',
    langSub: '영어를 배울 때 설명과 힌트를 보여 줄 언어를 선택합니다.',
    voiceTitle: '기본 학습 음성을 선택해 주세요',
    voiceSub: '카드를 누르면 실제 목소리를 바로 들을 수 있어요. 대화 상대방은 반대 목소리로 말합니다.',
    femaleTitle: '여성 목소리',
    femaleSub: '기본 화자 · 상대방은 남성',
    maleTitle: '남성 목소리',
    maleSub: '기본 화자 · 상대방은 여성',
    tapToHear: '미리 듣기',
    playing: '재생 중…',
    themeTitle: '마음에 드는 테마를 골라 주세요',
    themeSub: '테마를 누르면 화면 색상이 바로 바뀝니다.',
    themes: { paper: '페이퍼', mist: '미스트', sage: '세이지', sand: '샌드', lilac: '라일락', ink: '잉크 (다크)' },
    doneTitle: '모두 준비되었어요!',
    doneSub: '이제 학습을 시작할 수 있어요. 언어, 기본 음성, 테마는 나중에 언제든지 설정(Account)에서 바꿀 수 있습니다.',
    summaryLang: '설명 언어',
    summaryVoice: '기본 음성',
    summaryTheme: '테마',
    nextStepLabel: '첫 방문 추천 단계',
    orientationTitle: '오리엔테이션부터 시작해요',
    orientationSub: 'artico 학습 방식과 나에게 맞는 시작 지점을 2분 만에 살펴보세요.',
    startOrientation: '오리엔테이션 시작하기',
    exploreHome: '또는 홈 먼저 둘러보기',
    back: '이전',
    next: '계속하기',
    finish: '학습 시작하기',
  },
}

const VoiceWaveIcon = ({ playing }) =>
  playing ? (
    <span className="ob-wave" aria-hidden="true">
      <i /><i /><i />
    </span>
  ) : (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="M15 9a4 4 0 0 1 0 6" />
      <path d="M18 6.5a8 8 0 0 1 0 11" />
    </svg>
  )

export default function OnboardingModal({
  preferences,
  suggestOrientation = false,
  alreadyOnOrientation = false,
  onComplete,
}) {
  const { activeLanguage, setLanguage, setSupportLanguage } = useLanguage()
  const [step, setStep] = useState(1) // 1=language, 2=voice, 3=theme, 4=all set
  const [chosenLang, setChosenLang] = useState(null) // null until user picks in step 1 (shows English prompt neutrally first)
  const [chosenVoice, setChosenVoice] = useState(preferences.voiceGender || 'female')
  const [playingVoice, setPlayingVoice] = useState(null)
  const audioRef = useRef(null)

  const displayLang = chosenLang || (step === 1 ? 'en' : activeLanguage) || 'en'
  const copy = COPY[displayLang] ?? COPY.en

  const stopPreview = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      audioRef.current = null
    }
    setPlayingVoice(null)
  }

  useEffect(() => {
    setIOSChromeHidden(true)
    return () => {
      stopPreview()
      setIOSChromeHidden(false)
    }
  }, [])

  const playVoiceSample = (gender) => {
    stopPreview()
    const src = `${BASE_URL}audio/onboarding/voice-${gender}.mp3`
    const audio = new Audio(src)
    audioRef.current = audio
    setPlayingVoice(gender)
    const done = () => {
      if (audioRef.current === audio) {
        audioRef.current = null
        setPlayingVoice(null)
      }
    }
    audio.addEventListener('ended', done)
    audio.addEventListener('error', done)
    void audio.play().catch(done)
  }

  const pickLanguage = (id) => {
    triggerIOSHaptic('selection')
    setChosenLang(id)
    if (id === 'en') setLanguage('en')
    else setSupportLanguage(id)
  }

  const pickVoice = (gender) => {
    triggerIOSHaptic('selection')
    setChosenVoice(gender)
    preferences.change({ voiceGender: gender })
    playVoiceSample(gender)
  }

  const pickTheme = (themeId) => {
    triggerIOSHaptic('selection')
    preferences.change({ theme: themeId })
  }

  const goStep = (nextStep) => {
    triggerIOSHaptic('light')
    stopPreview()
    setStep(nextStep)
  }

  const finish = (startOrientation = false) => {
    triggerIOSHaptic('success')
    stopPreview()
    if (!chosenLang) {
      setLanguage('en')
    }
    preferences.change({ voiceGender: chosenVoice, onboardingDone: true })
    onComplete?.({ startOrientation })
  }

  const currentLangMeta = LANGUAGE_CHOICES.find((l) => l.id === (chosenLang || activeLanguage)) ?? LANGUAGE_CHOICES[0]

  return (
    <div className={`ob-backdrop${isArticoIOS ? ' is-ios' : ''}`} role="presentation">
      <div
        className="ob-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ob-title"
        lang={displayLang}
      >
        <div className="ob-top">
          <span className="ob-wordmark artico-wordmark">
            artico<span className="artico-wordmark-dot" aria-hidden="true">.</span>
          </span>
          <div className="ob-progress" aria-label={copy.stepLabel(step)}>
            {[1, 2, 3, 4].map((n) => (
              <span
                key={n}
                className={`ob-seg${n === step ? ' is-current' : ''}${n < step ? ' is-done' : ''}`}
              />
            ))}
          </div>
        </div>

        {step === 1 && (
          <div className="ob-body">
            <h2 id="ob-title">{copy.langTitle}</h2>
            <p className="ob-sub">{copy.langSub}</p>
            <div className="ob-lang-grid" role="radiogroup" aria-label={copy.langTitle}>
              {LANGUAGE_CHOICES.map((item) => {
                const selected = chosenLang === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    className={`ob-lang-btn${selected ? ' is-selected' : ''}`}
                    onClick={() => pickLanguage(item.id)}
                  >
                    <span className="ob-lang-copy">
                      <strong lang={item.id}>{item.native}</strong>
                      <small>{item.sub}</small>
                    </span>
                    <span className="ob-check" aria-hidden="true">
                      {selected && <Glyph name="check" size={14} />}
                    </span>
                  </button>
                )
              })}
            </div>
            <div className="ob-actions">
              <button
                type="button"
                className="ob-primary"
                disabled={!chosenLang}
                onClick={() => goStep(2)}
              >
                {copy.next} →
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="ob-body">
            <h2 id="ob-title">{copy.voiceTitle}</h2>
            <p className="ob-sub">{copy.voiceSub}</p>
            <div className="ob-voice-grid" role="radiogroup" aria-label={copy.voiceTitle}>
              {[
                { id: 'female', avatar: 'sara', title: copy.femaleTitle, sub: copy.femaleSub },
                { id: 'male', avatar: 'leo', title: copy.maleTitle, sub: copy.maleSub },
              ].map((v) => {
                const selected = chosenVoice === v.id
                const playing = playingVoice === v.id
                return (
                  <button
                    key={v.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    className={`ob-voice-card${selected ? ' is-selected' : ''}${playing ? ' is-playing' : ''}`}
                    onClick={() => pickVoice(v.id)}
                  >
                    <span className="ob-voice-avatar" aria-hidden="true">
                      <PersonAvatar avatar={v.avatar} size={56} />
                    </span>
                    <strong className="ob-voice-title">{v.title}</strong>
                    <small className="ob-voice-sub">{v.sub}</small>
                    <span className={`ob-voice-pill${playing ? ' is-playing' : ''}`}>
                      <VoiceWaveIcon playing={playing} />
                      <span>{playing ? copy.playing : copy.tapToHear}</span>
                    </span>
                  </button>
                )
              })}
            </div>
            <div className="ob-actions">
              <button type="button" className="ob-secondary" onClick={() => goStep(1)}>
                ← {copy.back}
              </button>
              <button type="button" className="ob-primary" onClick={() => goStep(3)}>
                {copy.next} →
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="ob-body">
            <h2 id="ob-title">{copy.themeTitle}</h2>
            <p className="ob-sub">{copy.themeSub}</p>
            <div className="ob-theme-grid" role="radiogroup" aria-label={copy.themeTitle}>
              {THEME_SWATCHES.map((sw) => {
                const selected = preferences.theme === sw.id
                return (
                  <button
                    key={sw.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    className={`ob-theme-card${selected ? ' is-selected' : ''}`}
                    onClick={() => pickTheme(sw.id)}
                  >
                    <span
                      className="ob-theme-preview"
                      style={{ background: sw.canvas }}
                      aria-hidden="true"
                    >
                      <span className="ob-theme-mini-sheet" style={{ background: sw.sheet }}>
                        <i style={{ background: sw.ink, width: '62%' }} />
                        <i style={{ background: sw.ink, opacity: 0.35, width: '44%' }} />
                        <b style={{ background: sw.accent }} />
                      </span>
                    </span>
                    <span className="ob-theme-foot">
                      <strong>{copy.themes[sw.id] || sw.id}</strong>
                      {selected && <Glyph name="check" size={14} />}
                    </span>
                  </button>
                )
              })}
            </div>
            <div className="ob-actions">
              <button type="button" className="ob-secondary" onClick={() => goStep(2)}>
                ← {copy.back}
              </button>
              <button type="button" className="ob-primary" onClick={() => goStep(4)}>
                {copy.next} →
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="ob-body ob-done-body">
            <div className="ob-done-badge" aria-hidden="true">
              <Glyph name="check" size={26} />
            </div>
            <h2 id="ob-title">{copy.doneTitle}</h2>
            <p className="ob-sub">{copy.doneSub}</p>
            <dl className="ob-summary">
              <div>
                <dt>{copy.summaryLang}</dt>
                <dd>{currentLangMeta.native}</dd>
              </div>
              <div>
                <dt>{copy.summaryVoice}</dt>
                <dd>{chosenVoice === 'male' ? copy.maleTitle : copy.femaleTitle}</dd>
              </div>
              <div>
                <dt>{copy.summaryTheme}</dt>
                <dd>{copy.themes[preferences.theme] || preferences.theme}</dd>
              </div>
            </dl>
            {suggestOrientation && (
              <div className="ob-orientation-next">
                <HomeDeskArtwork kind="orientation" />
                <div className="ob-orientation-copy">
                  <span className="ob-orientation-eyebrow">{copy.nextStepLabel}</span>
                  <strong>{copy.orientationTitle}</strong>
                  <p>{copy.orientationSub}</p>
                </div>
              </div>
            )}
            <div className="ob-actions">
              <button type="button" className="ob-secondary" onClick={() => goStep(3)}>
                ← {copy.back}
              </button>
              <button
                type="button"
                className="ob-primary"
                onClick={() => finish(suggestOrientation)}
              >
                {suggestOrientation ? copy.startOrientation : copy.finish} →
              </button>
            </div>
            {suggestOrientation && !alreadyOnOrientation && (
              <button
                type="button"
                className="ob-skip-home"
                onClick={() => finish(false)}
              >
                {copy.exploreHome}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
