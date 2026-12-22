import { useEffect } from 'react'
import { setIOSChromeHidden, triggerIOSHaptic } from './iosCourseHost'
import './return-review-prompt.css'

const COPY = {
  en: {
    dueTitle: 'Ready for a quick review?',
    dueSub: (n, min) =>
      `${n} ${n === 1 ? 'phrase is' : 'phrases are'} ready right now (~${min} min).`,
    upcomingTitle: 'Warm up before you dive in?',
    upcomingSub: (n, min) =>
      `${n} ${n === 1 ? 'phrase' : 'phrases'} from your recent lessons ${n === 1 ? 'is' : 'are'} ready for an early pass (~${min} min).`,
    savedTitle: 'Review your saved phrases?',
    savedSub: (n) =>
      `You have ${n} saved ${n === 1 ? 'phrase' : 'phrases'} waiting whenever you want a quick refresh.`,
    reviewNow: 'Review now',
    skipForNow: 'Skip for now',
  },
  ja: {
    dueTitle: '軽く復習しませんか？',
    dueSub: (n, min) => `今ちょうど復習どきのフレーズが ${n} 件あります（約 ${min} 分）。`,
    upcomingTitle: '始める前に軽くウォームアップ？',
    upcomingSub: (n, min) => `最近学んだ ${n} 件のフレーズを先取りで復習できます（約 ${min} 分）。`,
    savedTitle: '保存したフレーズを見直しますか？',
    savedSub: (n) => `保存したフレーズが ${n} 件あります。いつでもさっと振り返れます。`,
    reviewNow: '今すぐ復習する',
    skipForNow: '今はスキップ',
  },
  zh: {
    dueTitle: '要快速复习一下吗？',
    dueSub: (n, min) => `现在正好有 ${n} 条表达到了复习时间（约 ${min} 分钟）。`,
    upcomingTitle: '开始前先热身一下？',
    upcomingSub: (n, min) => `最近学过的 ${n} 条表达可以提前过一遍（约 ${min} 分钟）。`,
    savedTitle: '要看看收藏的表达吗？',
    savedSub: (n) => `你收藏了 ${n} 条表达，随时可以快速回顾。`,
    reviewNow: '现在复习',
    skipForNow: '暂时跳过',
  },
  ko: {
    dueTitle: '가볍게 복습해 볼까요?',
    dueSub: (n, min) => `지금 복습하기 좋은 표현 ${n}개가 기다리고 있어요 (약 ${min}분).`,
    upcomingTitle: '시작하기 전에 가볍게 워밍업할까요?',
    upcomingSub: (n, min) => `최근에 익힌 표현 ${n}개를 미리 한 번 훑어볼 수 있어요 (약 ${min}분).`,
    savedTitle: '저장한 표현을 복습해 볼까요?',
    savedSub: (n) => `저장해 둔 표현 ${n}개를 언제든 가볍게 다시 볼 수 있어요.`,
    reviewNow: '지금 복습하기',
    skipForNow: '지금은 건너뛰기',
  },
  ne: {
    dueTitle: 'छिटो पुनरावृत्ति गर्ने हो?',
    dueSub: (n, min) => `अहिले समीक्षाका लागि ${n} वाक्यांश तयार छन् (करिब ${min} मिनेट)।`,
    upcomingTitle: 'सुरु गर्नुअघि हल्का अभ्यास गर्ने हो?',
    upcomingSub: (n, min) => `हालै सिकेका ${n} वाक्यांश अलि अगाडि नै दोहोर्‍याउन सकिन्छ (करिब ${min} मिनेट)।`,
    savedTitle: 'सुरक्षित वाक्यांशहरू हेर्ने हो?',
    savedSub: (n) => `तपाईंका ${n} सुरक्षित वाक्यांशहरू जहिले चाहनुहुन्छ तब हेर्न तयार छन्।`,
    reviewNow: 'अहिले समीक्षा गर्नुहोस्',
    skipForNow: 'अहिलेलाई छोड्नुहोस्',
  },
}

function ReviewCardArt() {
  return (
    <svg className="rr-art" viewBox="0 0 140 88" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path className="rr-art-ground" d="M22 76 Q70 79 118 75" strokeWidth="1.8" />
      <rect className="rr-art-back-a" x="34" y="34" width="72" height="38" rx="9" transform="rotate(-6 70 53)" strokeWidth="1.5" />
      <rect className="rr-art-back-b" x="36" y="31" width="72" height="38" rx="9" transform="rotate(4 72 50)" strokeWidth="1.5" />
      <g className="rr-art-front-group">
        <rect className="rr-art-front" x="33" y="27" width="74" height="42" rx="10" strokeWidth="1.75" />
        <path className="rr-art-ribbon" d="M89 27 V42 L93.5 38.5 L98 42 V27 Z" strokeWidth="1.4" />
        <path className="rr-art-lines" d="M44 41 Q61 39 78 41 M44 50 Q58 49 71 50" strokeWidth="1.7" />
        <path className="rr-art-check" d="M45 59 L49 63 L57 54" strokeWidth="2.2" />
      </g>
      <path className="rr-art-orbit" d="M25 44 C21 16 54 9 77 14 C94 17 104 18 112 11" strokeWidth="1.7" strokeDasharray="3.5 5" />
      <path className="rr-art-orbit-tip" d="M107 9 L114 10 L112 16" strokeWidth="1.7" />
    </svg>
  )
}

export default function ReturnReviewPrompt({
  mode = 'due',
  count = 0,
  lang = 'en',
  onReview,
  onSkip,
}) {
  const copy = COPY[lang] ?? COPY.en
  const estMinutes = Math.max(1, Math.round((Math.min(count, 12) * 30) / 60))

  useEffect(() => {
    setIOSChromeHidden(true, { scrim: true })
    const onKey = (event) => {
      if (event.key === 'Escape') onSkip?.()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      setIOSChromeHidden(false, { scrim: true })
    }
  }, [onSkip])

  const title =
    mode === 'due'
      ? copy.dueTitle
      : mode === 'upcoming'
        ? copy.upcomingTitle
        : copy.savedTitle

  const subtitle =
    mode === 'due'
      ? copy.dueSub(count, estMinutes)
      : mode === 'upcoming'
        ? copy.upcomingSub(count, estMinutes)
        : copy.savedSub(count)

  function handleReview() {
    triggerIOSHaptic('medium')
    onReview?.()
  }

  function handleSkip() {
    triggerIOSHaptic('selection')
    onSkip?.()
  }

  return (
    <div
      className="rr-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) handleSkip()
      }}
    >
      <div
        className="rr-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rr-title"
        lang={lang}
      >
        <span className="rr-handle" aria-hidden="true" />
        <ReviewCardArt />
        <h2 id="rr-title">{title}</h2>
        <p className="rr-sub">{subtitle}</p>
        <div className="rr-actions">
          <button type="button" className="rr-primary" onClick={handleReview}>
            {copy.reviewNow}
          </button>
          <button type="button" className="rr-skip" onClick={handleSkip}>
            {copy.skipForNow}
          </button>
        </div>
      </div>
    </div>
  )
}
