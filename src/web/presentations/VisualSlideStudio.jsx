import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../Language'

const OI = {
  blue: '#0072B2',
  vermilion: '#D55E00',
  teal: '#009E73',
  purple: '#CC79A7',
  orange: '#E69F00',
  sky: '#56B4E9',
  slate: '#64748B',
  slateDark: '#334155',
  slateMuted: '#94A3B8',
  slateLight: '#CBD5E1',
  ink: '#0F172A',
}

// Accessible darkened text and solid-badge tokens (WCAG 2.2 AA >= 4.5:1 on white/light tints)
const TEXT_PURPLE = '#86198F'
const TEXT_TEAL = '#0B5D45'
const TEXT_VERMILION = '#9A3412'

// Machado (2009) physiologically validated deuteranopia (severity 1.0) matrix.
const DEUTERANOPIA_MATRIX =
  '0.367322 0.860646 -0.227968 0 0 ' +
  '0.280085 0.672501 0.047413 0 0 ' +
  '-0.011820 0.042940 0.968881 0 0 ' +
  '0 0 0 1 0'

const DATA_PROVENANCE_EN = 'Illustrative synthetic teaching data'
const DATA_PROVENANCE_JA = '教育用の模擬データ (Illustrative synthetic teaching data)'

function useSpokenWalkthrough() {
  const [speakingKey, setSpeakingKey] = useState(null)
  const mountedRef = useRef(true)

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    if (mountedRef.current) {
      setSpeakingKey(null)
    }
  }, [])

  const speak = useCallback((text, key = 'default') => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
      return
    }
    if (speakingKey === key) {
      window.speechSynthesis.cancel()
      if (mountedRef.current) setSpeakingKey(null)
      return
    }
    window.speechSynthesis.cancel()
    const utterance = new window.SpeechSynthesisUtterance(text)
    utterance.lang = 'en-US'
    utterance.rate = 0.97
    utterance.pitch = 1
    try {
      const voices = window.speechSynthesis.getVoices?.() || []
      const usVoice =
        voices.find((v) => v.lang === 'en-US' && /Samantha|Alex|Google US|Natural/i.test(v.name)) ||
        voices.find((v) => v.lang === 'en-US') ||
        voices.find((v) => v.lang?.startsWith('en'))
      if (usVoice) utterance.voice = usVoice
    } catch {
      // Fallback to browser default en-US voice.
    }
    utterance.onstart = () => {
      if (mountedRef.current) setSpeakingKey(key)
    }
    utterance.onend = () => {
      if (mountedRef.current) setSpeakingKey(null)
    }
    utterance.onerror = () => {
      if (mountedRef.current) setSpeakingKey(null)
    }
    if (mountedRef.current) setSpeakingKey(key)
    window.speechSynthesis.speak(utterance)
  }, [speakingKey])

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  return { speakingKey, speak, stop }
}

function DeuteranopiaFilterDefs({ filterId }) {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
    >
      <defs>
        <filter id={filterId} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values={DEUTERANOPIA_MATRIX} />
        </filter>
      </defs>
    </svg>
  )
}

export const VISUAL_SLIDE_CATALOG = {
  'crispr-ae': {
    id: 'crispr-ae',
    field: 'Biology (Molecular Genetics)',
    jaField: '生物学 (分子遺伝学)',
    shortLabel: 'CRISPR-Cas9 (Assertion-Evidence)',
    jaShortLabel: 'CRISPR-Cas9 (主張・証拠)',
    beforeTag: 'BEFORE · TOPIC HEADER + BULLET DUMP + 3D RED-GREEN BARS',
    jaBeforeTag: '改善前 · トピック見出し + 箇条書き + 3D赤緑棒グラフ',
    afterTag: 'AFTER · ASSERTION-EVIDENCE + ALIGNED REPLICATE DOT PLOT',
    jaAfterTag: '改善後 · 主張見出し + 整列ドットプロット',
    beforeHeadline: 'CRISPR-CAS9 EDITING RESULTS',
    afterHeadline: 'eSpCas9-v3 cuts off-target edits 14-fold while keeping 78% on-target efficiency',
    jaAfterHeadline: 'eSpCas9-v3 はオンターゲット効率 78% を維持したままオフターゲット編集を 14 分の 1 に削減する',
    supportsColorblindToggle: true,
    supportsPolarityToggle: false,
    dataNote: 'Illustrative synthetic teaching data: PCSK9 editing in primary human hepatocytes, n = 6 biological donor replicates.',
    jaDataNote: '教育用の模擬データ: ヒト初代肝細胞 PCSK9 遺伝子座の編集比較 (n = 6 ドナー反復)。',
    spokenWalkthrough:
      'On the left is desired on-target editing at PCSK9; on the right is unwanted off-target cutting, where lower is safer. Wild-type Cas9 in gray hits 82 percent on-target, but leaves a 4.2 percent off-target risk. Our engineered eSpCas9-v3 in blue preserves 78 percent efficiency while driving off-target cuts down 14-fold to 0.3 percent across all six donor replicates.',
    jaSpokenSummary:
      '左パネルが狙い通りのオンターゲット効率、右パネルが避けたいオフターゲット切断率です。灰色の野生型に比べ、青と青緑で強調した eSpCas9-v3 は効率 78% を保ちながらオフターゲットを 0.3% へ 14 分の 1 に抑えています。',
    rationale:
      'Garner & Alley (2013) demonstrated that replacing topic headers and dense bullet lists with a 1-to-2-line assertion headline plus visual evidence lifted technical comprehension from 42% to 59% and cut misconceptions roughly 10-fold. Separating on-target (0-100%) and off-target (0-5%) onto aligned zero-baseline panels keeps small safety ratios optically honest while plotting all 6 replicates and 95% CI whiskers.',
    jaRationale:
      'Garner & Alley (2013) の実証研究では、トピック見出しと箇条書きを「1〜2行の主張文 + 視覚的証拠」に置き換えることで、理解度が 42% から 59% に上昇し、技術的誤解が約10分の1に減少しました。さらに軸を分離しつつ 0 基線を維持し、n=6 の生データ点と 95% 信頼区間を示すことで誠実な比較を実現しています。',
    whenToBreak:
      'Use a short topic title (not a forced claim) on title slides, section dividers, or 3-part roadmap slides. When distributing an asynchronous pre-read memo without a live speaker, write a separate self-contained handout instead of cramming paragraphs onto projected slides.',
    jaWhenToBreak:
      'タイトルスライドやセクション区切り、全体ロードマップには短いトピック見出しが適しています。また発表者なしで読まれる事前配布資料では、投影用スライドに文章を詰め込むのではなく別の配布ドキュメントに分離します。',
    hotspots: [
      {
        id: 'assertion',
        label: '1. Assertion Headline',
        jaLabel: '1. 主張見出し',
        title: 'One-sentence takeaway filters out clutter',
        jaTitle: '1文の主張が不要な情報をふるい落とす',
        body: 'Replacing the vague noun phrase "CRISPR-Cas9 Editing Results" with a complete sentence tells the audience what the evidence proves before their eyes scan a single number.',
        jaBody: '曖昧な名詞句を「何が証明されたか」を述べる1文に変えることで、聴衆はデータを見る前に核心を把握できます。',
      },
      {
        id: 'dual-panel',
        label: '2. Aligned Dual Panels',
        jaLabel: '2. 整列した2パネル',
        title: 'Position along common zero-baseline scales (Cleveland Rank 1)',
        jaTitle: '共通の 0 基線スケールでの位置比較 (Cleveland 第1位)',
        body: 'Putting 82% and 0.3% on one 3D bar chart crushes the off-target difference into invisible slivers. Two aligned zero-baseline panels preserve exact ratio legibility across both metrics.',
        jaBody: '82% と 0.3% を1つの3D棒グラフに載せるとオフターゲットの差が潰れてしまいます。0基線を保った2パネル構成なら両指標の比率を正確に比較できます。',
      },
      {
        id: 'uncertainty',
        label: '3. Replicates & 95% CI',
        jaLabel: '3. 反復点と 95% CI',
        title: 'Honest uncertainty beats sterile minimalism',
        jaTitle: '過剰な簡略化を避け、ばらつきを誠実に示す',
        body: 'Overlaying all 6 biological donor replicates plus explicit 95% confidence whiskers prevents opaque bars from hiding outliers or small sample sizes.',
        jaBody: 'n=6 のドナー反復点と 95% 信頼区間のエラーバーを明示することで、平均値だけの棒グラフが隠しがちなばらつきを透明化します。',
      },
      {
        id: 'cvd-safe',
        label: '4. Okabe-Ito + Shapes',
        jaLabel: '4. Okabe-Ito 色覚配慮 + 形状',
        title: 'Colorblind-safe focus with non-color redundancy',
        jaTitle: '色だけに頼らない二重エンコーディング',
        body: 'Toggle Deuteranopia above: the Before red-green bars collapse into muddy olive, while the After slide stays unmistakable through muted gray baselines, Okabe-Ito Blue/Teal accents, distinct marker shapes, and direct callouts.',
        jaBody: '上の「2型色覚シミュレーション」を切り替えてみてください。改善前の赤緑グラフは識別困難になりますが、改善後は灰色背景 + Okabe-Ito 青/青緑 + 記号形状 + 直接ラベルにより完全に判読できます。',
      },
    ],
  },

  'typography-contrast': {
    id: 'typography-contrast',
    field: 'Visual Ergonomics (Typography & Polarity)',
    jaField: '視覚エルゴノミクス (書体・余白・極性)',
    shortLabel: 'Typography, Contrast & Polarity',
    jaShortLabel: '書体・コントラスト・背景極性',
    beforeTag: 'BEFORE · ALL CAPS + RED-ON-GREEN + BOTTOM CAPTION COLLISION',
    jaBeforeTag: '改善前 · 全部大文字 + 赤緑低コントラスト + 字幕被り',
    afterTag: 'AFTER · SENTENCE CASE + 20+ PT + 60-30-10 + CAPTION SAFE ZONE',
    jaAfterTag: '改善後 · センテンスケース + 20pt以上 + 60-30-10 + 字幕安全領域',
    beforeHeadline: 'SYSTEM PERFORMANCE AND OPTICAL CONTRAST SUMMARY',
    afterHeadline: 'Sentence case, 20+ pt type, and 7:1 contrast keep slides readable from the back row',
    jaAfterHeadline: 'センテンスケース・20pt以上・コントラスト比 7:1 が最後列からの可読性を守る',
    supportsColorblindToggle: true,
    supportsPolarityToggle: true,
    dataNote: 'Illustrative synthetic teaching data grounded in Legge & Bigelow (2011), Tinker (1963), and WCAG 2.2 AA standards.',
    jaDataNote: '教育用の視覚設計デモ (Legge & Bigelow 2011, Tinker 1963, WCAG 2.2 AA 基準に基づく)。',
    spokenWalkthrough:
      'Slide typography is optical engineering, not decoration. Sentence case reads roughly 14 percent faster than all caps because lowercase ascenders and descenders give every word a recognizable silhouette. Keeping body labels above 20 points, reserving 10 percent of the canvas for one colorblind-safe accent, and leaving the bottom 14 percent clear protects back-row viewers and live captions.',
    jaSpokenSummary:
      'スライドのタイポグラフィは好みではなく光学設計です。小文字混じりのセンテンスケースは語形が識別しやすく約14%速く読めます。20pt以上の文字、60-30-10の配色制約、下部14%の字幕安全領域を守るだけで、最後列やオンライン参加者の可読性が劇的に向上します。',
    rationale:
      'Legge & Bigelow (2011) showed fluent reading collapses below roughly 0.2 degrees of lowercase x-height visual angle (about 18-22 pt on a standard 16:9 lecture screen viewed from 12 meters). Because projectors wash out 30-50% of contrast under room light, targeting >= 7:1 text contrast on either a light or dark canvas protects legibility.',
    jaRationale:
      'Legge & Bigelow (2011) によれば、小文字 x-height の視角が約 0.2 度を下回ると読解速度が急落します (12m 後方では約 18〜22pt に相当)。プロジェクター投影では実コントラストが 30〜50% 低下するため、テキストは 7:1 以上を目標にします。',
    whenToBreak:
      'ALL CAPS works well for tiny 1-to-3-word category kickers ("STAGE 2", "CASE STUDY") with generous letter-spacing. Switch polarity intentionally: use light canvases in sunlit classrooms and hybrid Zoom note-taking sessions, and switch to dark charcoal canvases in darkened auditoriums or when displaying fluorescence micrographs, astronomy, or MRI slices.',
    jaWhenToBreak:
      '1〜3語の短いラベル (例: STAGE 2) に字間を広げた大文字を使うのは有効です。また背景極性も部屋に合わせて切り替えます。明るい教室やメモを取る会議は白背景、暗い大ホールや蛍光顕微鏡・MRI・天体画像には濃いダーク背景が適しています。',
    hotspots: [
      {
        id: 'sentence-case',
        label: '1. Sentence Case & 20+ pt',
        jaLabel: '1. センテンスケースと 20pt 以上',
        title: 'Word silhouettes and back-row x-height',
        jaTitle: '語形の輪郭と最後列からの視角',
        body: 'Lowercase ascenders (b, d, h) and descenders (g, p, y) speed scanning by 13-14% compared with rectangular ALL CAPS blocks. High x-height sans-serifs at 20+ pt survive projector blur.',
        jaBody: '小文字の上下の突き出しにより単語の輪郭が一目で判別でき、全部大文字より 13〜14% 速く読めます。x-height の高いサンセリフ体 20pt 以上なら投影ぼけにも耐えます。',
      },
      {
        id: 'polarity',
        label: '2. Room-Matched Polarity',
        jaLabel: '2. 会場に合わせた明暗極性',
        title: 'Use the Light / Dark Room toggle above',
        jaTitle: '上の「明るい教室 / 暗い会場」トグルで体験',
        body: 'Neither light nor dark is universally superior. Notice how switching to Dark Auditorium adapts both canvas and accents (Sky Blue #56B4E9 and Orange #E69F00) to maintain WCAG AA+ contrast.',
        jaBody: '白背景と黒背景に絶対の正解はありません。暗い会場モードへ切り替えると、背景だけでなくアクセント色も暗背景向け Okabe-Ito (#56B4E9 と #E69F00) に最適化されます。',
      },
      {
        id: 'budget',
        label: '3. 60-30-10 Restraint',
        jaLabel: '3. 60-30-10 配色ルール',
        title: 'Whitespace makes the 10% accent pop preattentively',
        jaTitle: '余白があるから 10% のアクセントが際立つ',
        body: 'Devoting 60% to calm canvas and 30% to neutral slate structure eliminates visual noise so the single 10% semantic accent steers attention immediately.',
        jaBody: '60%を静かな背景、30%を中立グレーの構造に充てることでノイズが減り、10%のアクセント色へ視線が自動的に集まります。',
      },
      {
        id: 'safe-zone',
        label: '4. Bottom 14% Safe Zone',
        jaLabel: '4. 下部 14% 字幕安全領域',
        title: 'Clear of Zoom auto-captions and auditorium heads',
        jaTitle: 'Zoom 自動字幕や前の席の頭を避ける設計',
        body: 'Live captions and flat-floor audience heads routinely block the bottom 12-15% of the screen. Keeping axis titles and key takeaways above that line prevents accidental occlusion.',
        jaBody: 'オンライン会議の自動字幕やフラットな会場の前列の頭は画面下部 12〜15% を隠します。軸ラベルや結論はその上側に配置します。',
      },
    ],
  },

  'kaplan-meier': {
    id: 'kaplan-meier',
    field: 'Clinical Medicine (Oncology)',
    jaField: '臨床医学 (腫瘍学)',
    shortLabel: 'Kaplan-Meier Survival Curve',
    jaShortLabel: 'カプラン・マイヤー生存曲線',
    beforeTag: 'BEFORE · RAINBOW SUBGROUP SPAGHETTI + HIDDEN LEGEND',
    jaBeforeTag: '改善前 · 虹色スパゲッティ曲線 + 凡例往復',
    afterTag: 'AFTER · MUTED CONTROL + SHADED 95% CI + DIRECT LABELS',
    jaAfterTag: '改善後 · 灰色対照群 + 95%信頼区間 + 直接ラベル',
    beforeHeadline: 'KAPLAN-MEIER ANALYSIS',
    afterHeadline: 'Adding the targeted inhibitor extends median overall survival by 7.4 months',
    jaAfterHeadline: '分子標的薬の併用により全生存期間中央値が 7.4 か月延長した',
    supportsColorblindToggle: true,
    supportsPolarityToggle: false,
    dataNote: 'Illustrative synthetic teaching data: Phase II randomized oncology cohort (N = 180; 90 per arm, 36-month follow-up).',
    jaDataNote: '教育用の模擬データ: 第II相無作為化試験モデル (N = 180、各群 90 例、36 か月追跡)。',
    spokenWalkthrough:
      'We tracked 180 patients over three years, with overall survival on the vertical axis and months from treatment on the horizontal axis. Standard chemotherapy in dashed gray reached median survival at 11.2 months. Adding the targeted inhibitor in solid blue shifted median survival to 18.6 months, a 7.4-month gain with non-overlapping confidence bands and a hazard ratio of 0.62.',
    jaSpokenSummary:
      '180名を36か月追跡した生存曲線です。破線グレーの標準化学療法では生存期間中央値が11.2か月でしたが、実線ブルーの併用群では18.6か月へ7.4か月延長し、95%信頼区間も明確に分離しています。',
    rationale:
      'Franconeri et al. (2021) highlight how separate legend boxes trigger split-attention "legend ping-pong" costing 10+ seconds of visual search. Direct endpoint labels, solid-vs-dashed redundancy, translucent 95% CI bands, and a simplified 4-timepoint at-risk strip communicate clinical magnitude and statistical rigor simultaneously.',
    jaRationale:
      'Franconeri ら (2021) が示す通り、離れた凡例ボックスは視線往復を生み解読に10秒以上を奪います。曲線の右端への直接ラベル、実線・破線の併用、半透明の95%信頼区間帯、4時点のリスク人数表により、臨床的意義と統計的厳密さを同時に伝えられます。',
    whenToBreak:
      'When submitting to a peer-reviewed medical journal (NEJM, Lancet) or FDA briefing package, keep full censoring tick marks, detailed 6-month risk tables, and subgroup forest plots in the manuscript or numbered Q&A backup slides rather than on a 60-second live main slide.',
    jaWhenToBreak:
      '医学誌への投稿図や審査資料では、打ち切りマークや細かいリスク人数表、サブグループ解析が必要です。ライブ発表では本編スライドを主要2群に絞り、詳細表は番号付きの質疑用バックアップスライドへ配置します。',
    hotspots: [
      {
        id: 'magnitude',
        label: '1. Clinical Magnitude Headline',
        jaLabel: '1. 臨床的効果量の見出し',
        title: 'Lead with 7.4 months gained, not opaque jargon',
        jaTitle: '統計記号ではなく「7.4 か月延長」から語る',
        body: 'Clinicians and non-specialists immediately grasp "+7.4 months median survival"; the hazard ratio (HR 0.62, p = 0.004) then confirms statistical strength right beside the gap.',
        jaBody: '「中央値 7.4 か月延長」を先に示し、ハザード比 0.62 や p 値は比較矢印の横に添えることで、専門外にも瞬時に意味が伝わります。',
      },
      {
        id: 'ci-ribbons',
        label: '2. Dual-Encoded Curves & 95% CI',
        jaLabel: '2. 線種併用と 95% CI 帯',
        title: 'Solid Blue vs. Dashed Gray with translucent uncertainty',
        jaTitle: '実線ブルー vs 破線グレー + 半透明信頼区間',
        body: 'Instead of 6 rainbow curves, the control arm drops to dashed muted slate and the focal combination stands out in solid Okabe-Ito Blue with a soft 95% CI ribbon.',
        jaBody: '6本の虹色曲線を整理し、標準治療を破線グレー、試験治療を実線ブルーに絞ることで、色覚特性があっても95%信頼区間ごと明確に識別できます。',
      },
      {
        id: 'median-drop',
        label: '3. 50% Median Drop-Lines',
        jaLabel: '3. 50% 中央値ガイド線',
        title: 'Visual bridge from 11.2 mo to 18.6 mo',
        jaTitle: '11.2 か月と 18.6 か月の差を視覚的に架橋',
        body: 'Explicit drop-lines from the 50% reference line eliminate mental estimation and anchor the speaker\'s exact spoken comparison.',
        jaBody: '生存率50%からの垂線と水平矢印により、聴衆が頭の中で目盛りを辿る負担をなくし、話し手の数値説明と視線を完全に同期させます。',
      },
      {
        id: 'at-risk',
        label: '4. Simplified At-Risk Strip',
        jaLabel: '4. 整理されたリスク人数表',
        title: 'Sample provenance without microscopic 7 pt clutter',
        jaTitle: '極小文字を避けつつ追跡人数を誠実に明示',
        body: 'Showing 4 aligned checkpoints (0, 12, 24, 36 mo) in readable tabular numbers preserves late-stage sample transparency while staying above the caption safe zone.',
        jaBody: '0・12・24・36か月の4時点に絞って等幅数字で縦揃えすることで、後半の追跡症例数の減少を隠さず、かつ可読サイズを維持します。',
      },
    ],
  },

  'tail-latency': {
    id: 'tail-latency',
    field: 'Computer Science (Distributed Systems)',
    jaField: 'コンピュータサイエンス (分散システム)',
    shortLabel: 'Tail Latency Cliff (p50 vs. p99)',
    jaShortLabel: 'テールレイテンシ急増 (p50 vs p99)',
    beforeTag: 'BEFORE · MISLEADING AVERAGE BAR + RAW QUANTILE TABLE',
    jaBeforeTag: '改善前 · 誤解を招く平均棒グラフ + 生分位表',
    afterTag: 'AFTER · DUAL CURVE + SATURATION CLIFF + AUTOSCALE RULE',
    jaAfterTag: '改善後 · 2曲線比較 + 飽和ゾーン + オートスケール基準',
    beforeHeadline: 'API LATENCY PERFORMANCE',
    afterHeadline: 'Median latency stays flat at 14 ms while p99 spikes 30-fold above 75% CPU load',
    jaAfterHeadline: 'CPU 負荷 75% 超で中央値は 14 ms のままだが、p99 遅延は 30 倍に急増する',
    supportsColorblindToggle: true,
    supportsPolarityToggle: false,
    dataNote: 'Illustrative synthetic teaching data: Checkout microservice load test (1,000-9,000 req/s; 20-95% CPU utilization).',
    jaDataNote: '教育用の模擬データ: 決済マイクロサービス負荷試験 (1,000〜9,000 req/s、CPU 使用率 20〜95%)。',
    spokenWalkthrough:
      'If you only watch median response time in dashed gray, our checkout API looks effortless all the way to 90 percent CPU, hovering near 14 milliseconds. Watch what happens when we track the 99th percentile in solid vermilion, representing the slowest one percent of shoppers. Past 75 percent utilization, request queues compound exponentially, blowing through our 100-millisecond SLA to 420 milliseconds. That is why we must autoscale at 65 percent CPU.',
    jaSpokenSummary:
      '破線グレーの中央値 (p50) だけを見ると負荷 90% でも 14〜18 ms と順調に見えます。しかし朱色の p99 (遅い上位1%) は CPU 75% を超えた瞬間に待ち行列が爆発し、SLA 100 ms を大きく超える 420 ms まで跳ね上がります。だからオートスケールは 65% で発動すべきです。',
    rationale:
      'Averages and medians conceal non-linear queueing explosions (Little\'s Law / M/M/1 saturation). Keeping a linear zero-baseline y-axis preserves the true 30-fold shock of the tail spike, while embedding the 100 ms SLA line and 65% autoscale trigger connects the measurement directly to an engineering decision.',
    jaRationale:
      '平均値や中央値は待ち行列理論による非線形な飽和崖を隠してしまいます。0基線の線形縦軸で30倍の跳ね上がりをそのまま見せ、100ms SLA線と65%オートスケール目標をグラフ内に直接描くことで、観測データから即座に設計判断へ繋げています。',
    whenToBreak:
      'A logarithmic y-axis is justified when systems engineers need to inspect both 0.5 ms cache hits and 500 ms database stalls on one plot, provided the speaker explicitly announces the log scale aloud ("Notice every grid step multiplies latency by ten").',
    jaWhenToBreak:
      '0.5 ms のキャッシュ応答と 500 ms のDB遅延を同時に検証する専門家向けレビューでは対数縦軸も有効です。ただし必ず口頭で「縦軸は1目盛り10倍の対数スケールです」と明示する必要があります。',
    hotspots: [
      {
        id: 'tails',
        label: '1. Flat p50 vs. Spiking p99',
        jaLabel: '1. 平坦な p50 と急騰する p99',
        title: 'Why averages lie during queueing congestion',
        jaTitle: '平均値・中央値が障害を隠す構造を可視化',
        body: 'Placing dashed gray p50 right underneath solid vermilion p99 makes the 30-fold divergence unmistakable in under one second.',
        jaBody: '平坦な破線グレー (p50) の真上に急騰する実線朱色 (p99) を並べることで、30倍の乖離が一瞬で直感的に理解できます。',
      },
      {
        id: 'cliff',
        label: '2. Saturation Zone (>75%)',
        jaLabel: '2. 飽和ゾーン (>75% CPU)',
        title: 'Direct inflection callout eliminates guesswork',
        jaTitle: '変曲点を面で囲い、危険領域を明示',
        body: 'Subtle warm shading past 75% CPU turns an abstract curve bend into a clear operational boundary where request queues compound.',
        jaBody: 'CPU 75% 右側を薄い暖色で区切ることで、単なる曲線の傾きが「待ち行列が爆発する危険帯」として視覚的に記憶に残ります。',
      },
      {
        id: 'decision',
        label: '3. Embedded SLA & 65% Rule',
        jaLabel: '3. SLA 線と 65% 基準',
        title: 'Put the engineering action inside the visual',
        jaTitle: '次の意思決定をグラフ内部に直接配置',
        body: 'Drawing the 100 ms checkout timeout SLA and the 65% autoscale trigger directly on the axes answers "So what should we change?" without adding a single bullet point.',
        jaBody: '100 ms SLA 線と 65% オートスケール目標を直接書き込むことで、箇条書きを増やさずに「何を変更すべきか」を完結させています。',
      },
      {
        id: 'linear',
        label: '4. Honest Linear Zero Scale',
        jaLabel: '4. 0 基線の線形スケール',
        title: 'Preserves the true 30x magnitude shock',
        jaTitle: '30 倍の悪化幅を過小評価させない',
        body: 'Starting at 0 ms on a linear scale lets executives and engineers feel the real gap between 14 ms and 420 ms.',
        jaBody: '0 ms からの線形縦軸により、14 ms と 420 ms の圧倒的な落差が非専門家にも実感として伝わります。',
      },
    ],
  },

  'volcano-plot': {
    id: 'volcano-plot',
    field: 'Genomics (Transcriptomics)',
    jaField: 'ゲノミクス (RNA-seq 発現解析)',
    shortLabel: 'RNA-seq Volcano Plot',
    jaShortLabel: 'RNA-seq ボルケーノプロット',
    beforeTag: 'BEFORE · DEFAULT R/GGPLOT RED-GREEN LABEL SOUP',
    jaBeforeTag: '改善前 · ツール初期設定の赤緑 + 重複ラベル乱立',
    afterTag: 'AFTER · MUTED CLOUD + OKABE-ITO CLUSTERS + 3 FOCAL GENES',
    jaAfterTag: '改善後 · 灰色背景 + 色覚配慮クラスタ + 厳選3遺伝子',
    beforeHeadline: 'VOLCANO PLOT (STIMULATED VS CONTROL)',
    afterHeadline: 'Inflammatory stimulus activates IL6 and STAT3 while suppressing regulatory FOXP3',
    jaAfterHeadline: '炎症刺激により IL6 と STAT3 が強く誘導され、制御性因子 FOXP3 が抑制された',
    supportsColorblindToggle: true,
    supportsPolarityToggle: false,
    dataNote: 'Illustrative synthetic teaching data: Bulk RNA-seq of stimulated vs. unstimulated immune cells (14,200 genes, n = 4 per group).',
    jaDataNote: '教育用の模擬データ: 炎症刺激 vs 対照免疫細胞のバルク RNA-seq (14,200 遺伝子、各群 n = 4)。',
    spokenWalkthrough:
      'Each point represents one of 14,200 measured genes. Moving right means stronger activation under inflammatory stimulus; moving higher means stronger statistical confidence above our 1 percent false-discovery dashed line. While more than 13,000 unchanged genes sit quietly in gray, pro-inflammatory IL6 and STAT3 surge on the upper right in vermilion circles, while the regulatory brake FOXP3 drops sharply on the upper left in blue squares.',
    jaSpokenSummary:
      '1点1点が14,200個の遺伝子です。右へ行くほど発現上昇、上へ行くほど統計的確実性が高くなります。変化のない13,700余りの遺伝子を薄い灰色へ退かせたことで、右上の朱色丸 (IL6, STAT3) の上昇と左上の青四角 (FOXP3) の抑制が一目で浮かび上がります。',
    rationale:
      'Susan McConnell\'s rule ("Show the data you want to explain, and explain the data you show") and Bang Wong\'s Nature Methods colorblind guidelines transform raw bioinformatics outputs into clear stories: mute non-significant background points, replace red-green with Vermilion circles vs. Blue squares, translate log axes into plain directional cues, and label only the genes you actually discuss.',
    jaRationale:
      'Susan McConnell の「説明するデータだけを見せ、見せたデータはすべて説明する」原則と Bang Wong の色覚配慮指針を適用しています。有意でない点を薄灰色に沈め、赤緑を「朱色丸 vs 青四角」へ変え、対数軸に方向説明を添えて語る3遺伝子だけを明示しました。',
    whenToBreak:
      'In a supplementary figure, interactive HTML explorer, or lab-meeting debugging session, displaying top-30 gene labels or searchable tooltips is useful for hypothesis mining. Strip back to 3-5 named pathway anchors whenever speaking live to a broader audience.',
    jaWhenToBreak:
      '論文の補足図や研究室内の探索的ミーティングでは上位30遺伝子のラベルや検索可能テーブルが役立ちます。一方、幅広い聴衆へのライブ発表では口頭で言及する3〜5遺伝子に絞るのが鉄則です。',
    hotspots: [
      {
        id: 'axis-guide',
        label: '1. Translated Log Axes',
        jaLabel: '1. 対数軸の平易な方向翻訳',
        title: 'Overcoming the Curse of Expertise (Franconeri, 2021)',
        jaTitle: '専門家の呪いを解く方向ガイド',
        body: 'Keeping technical units (log2 Fold Change, -log10 adj. p) while adding plain directional cues ("← Lower | Higher →") lets mixed audiences orient themselves in two seconds.',
        jaBody: '専門表記 (log2FC, -log10 adj. p) を保ちつつ「← 低下 | 上昇 →」の方向ガイドを添えることで、異分野の聴衆も2秒で軸を理解できます。',
      },
      {
        id: 'gray-cloud',
        label: '2. Muted Background Cloud',
        jaLabel: '2. 非有意点の薄灰色化',
        title: 'Silence 13,720 unchanged genes so the signal pops',
        jaTitle: '13,720 の非変化遺伝子を背景へ退かせる',
        body: 'Pushing non-significant points to soft gray (#CBD5E1) maximizes visual signal-to-noise ratio (Doumont) without hiding the full genome-wide distribution.',
        jaBody: '有意でない13,720点を淡い灰色へ落とすことで、全遺伝子分布の誠実さを保ちながら重要な両翼だけを瞬時に際立たせます。',
      },
      {
        id: 'curated-genes',
        label: '3. 3 Curated Gene Callouts',
        jaLabel: '3. 厳選した3遺伝子ラベル',
        title: 'IL6, STAT3, and FOXP3 with zero label collisions',
        jaTitle: 'IL6・STAT3・FOXP3 を重なりゼロで配置',
        body: 'Replacing 25 colliding default R labels with three clean leader-line annotations focuses attention solely on the biological mechanism being narrated.',
        jaBody: 'ツール出力の重なり合う25個のラベルを削り、解説する IL6・STAT3・FOXP3 の3つだけを明快な引き出し線で示しています。',
      },
      {
        id: 'shape-color',
        label: '4. Vermilion Circles vs. Blue Squares',
        jaLabel: '4. 朱色丸 vs 青四角',
        title: 'Dual shape + hue encoding defeats red-green failure',
        jaTitle: '色と形の二重符号化で赤緑問題を解消',
        body: 'Under Simulated Deuteranopia, the Before red-green plot blurs together; the After slide preserves 100% separation through Blue squares vs. Vermilion circles and direct side summaries.',
        jaBody: '2型色覚シミュレーション下では改善前の赤緑が溶け合いますが、改善後は朱色の円と青の四角および右側の要約パネルにより完全に識別可能です。',
      },
    ],
  },

  'grid-multiples': {
    id: 'grid-multiples',
    field: 'Climate & Business Operations',
    jaField: '気候・エネルギー事業運営',
    shortLabel: 'Grid Decarbonization (Small Multiples)',
    jaShortLabel: '電力脱炭素 (スモールマルチプルズ)',
    beforeTag: 'BEFORE · 6-LINE RAINBOW SPAGHETTI + DUAL Y-AXIS BARS',
    jaBeforeTag: '改善前 · 6本虹色スパゲッティ + 二重縦軸棒グラフ',
    afterTag: 'AFTER · 2x2 SMALL MULTIPLES + SHARED Y-SCALE + SINGLE SPOTLIGHT',
    jaAfterTag: '改善後 · 2x2 スモールマルチプルズ + 共通縦軸 + 単一強調',
    beforeHeadline: '2035 GRID DECARBONIZATION OVERVIEW',
    afterHeadline: '4-hour storage cuts CAISO emissions 62% by 2035 at the lowest marginal cost ($11/MWh)',
    jaAfterHeadline: '4時間蓄電池の導入で CAISO は最小限界費用 ($11/MWh) で排出量を 62% 削減できる',
    supportsColorblindToggle: true,
    supportsPolarityToggle: false,
    dataNote: 'Illustrative synthetic teaching data: 2025 vs. 2035 regional utility planning scenarios (g CO2e/kWh and $/MWh).',
    jaDataNote: '教育用の模擬データ: 2025年対2035年 地域別系統脱炭素モデル (g CO2e/kWh および $/MWh)。',
    spokenWalkthrough:
      'All four panels share the exact same vertical emissions scale from zero to 500 grams of CO2 per kilowatt-hour, moving from 2025 on the left to 2035 on the right. Looking across our three peer grids in dashed gray, emissions decline modestly while storage costs range from 18 to 29 dollars per megawatt-hour. In California, highlighted in solid teal at top left, four-hour storage drives a 62 percent emissions drop for just 11 dollars per megawatt-hour, making it our highest-return capital priority.',
    jaSpokenSummary:
      '4つのパネルはすべて縦軸 0〜500 g CO2e/kWh の共通スケールで2025年から2035年への変化を示しています。破線グレーの他地域と比べ、左上・青緑で強調した CAISO は最小コスト $11/MWh で 62% の排出削減を達成し、最優先の投資先であることが一目でわかります。',
    rationale:
      'Edward Tufte\'s Small Multiples untangle multi-line spaghetti charts while exploiting Cleveland & McGill Rank 2 perception (position along identical non-aligned scales). Keeping faint gray ghosts of peer regions inside each panel preserves relative comparison, while separating marginal cost into an aligned mini-bar removes dual-y-axis distortion.',
    jaRationale:
      'Edward Tufte のスモールマルチプルズは絡み合った多系列グラフを解きほぐし、共通縦軸での正確な比較 (Cleveland 第2位) を可能にします。各パネル背面に他地域の薄いゴースト線を残すことで相対比較を保ち、コストを独立ミニバーに分けて二重縦軸の錯覚を排除しました。',
    whenToBreak:
      'If your sole takeaway is the exact calendar date when two curves cross each other (e.g., when solar becomes cheaper than coal), plot those 2 curves together on one shared chart rather than splitting them into separate panels.',
    jaWhenToBreak:
      '「2本の曲線が交差する正確な時期」自体が結論の場合 (例: 太陽光コストが石炭を下回る年) は、分割せず同一の座標軸上に2本だけ重ねて描くほうが効果的です。',
    hotspots: [
      {
        id: 'multiples',
        label: '1. 2x2 Small Multiples',
        jaLabel: '1. 2x2 スモールマルチプルズ',
        title: 'Identical 0-500 y-axis across every region',
        jaTitle: '全4地域で 0〜500 の縦軸スケールを完全統一',
        body: 'Splitting tangled curves into four aligned panels lets the eye compare steepness and starting baselines effortlessly without tracing overlapping lines.',
        jaBody: '重なり合う線を4パネルに分解しつつ縦軸を完全統一することで、初期水準と削減勾配の両方をストレスなく比較できます。',
      },
      {
        id: 'ghosts',
        label: '2. Faint Peer Ghosts',
        jaLabel: '2. 背面の薄いゴースト比較線',
        title: 'Context without visual clutter',
        jaTitle: 'ノイズを増やさず相対位置を維持',
        body: 'Each panel keeps ultra-light gray trajectories of the other three grids behind its active slope, giving instant cross-region grounding.',
        jaBody: '各パネルの背後に他3地域の極薄グレー線を残しているため、パネルを分けても他地域との高さ関係が失われません。',
      },
      {
        id: 'spotlight',
        label: '3. Single Teal Priority Panel',
        jaLabel: '3. 単一の青緑強調パネル',
        title: 'Preattentive enclosure guides the capital decision',
        jaTitle: '囲い込みと単色強調で投資判断へ直結',
        body: 'Only CAISO receives Okabe-Ito Teal (#009E73), a solid slope, and a soft enclosure tint, spotlighting the single recommended investment region.',
        jaBody: '最優先投資先の CAISO だけに Okabe-Ito 青緑と淡い背景枠を使うことで、議論の焦点が瞬時に定まります。',
      },
      {
        id: 'no-dual-axis',
        label: '4. No Dual Y-Axis Distortion',
        jaLabel: '4. 二重縦軸の廃止',
        title: 'Aligned marginal-cost mini bars beside each slope',
        jaTitle: '限界費用を独立した共通スケール棒で併記',
        body: 'Dual y-axes allow arbitrary scaling tricks that fabricate false crossings. Moving $/MWh into a clean mini-bar beside each slope keeps both metrics transparent.',
        jaBody: '二重縦軸は目盛り調整次第で印象を操作できてしまいます。$/MWh を横の共通スケール・ミニバーへ分離することで誠実な2指標比較になります。',
      },
    ],
  },
}

// Deterministic coordinates for the RNA-seq Volcano Plot so SSR and hydration always match.
const VOLCANO_BG_POINTS = [
  [-1.3, 0.4], [-1.1, 1.1], [-0.9, 0.7], [-0.8, 1.6], [-0.6, 0.5], [-0.5, 1.2], [-0.4, 2.3],
  [-0.3, 0.9], [-0.2, 1.7], [-0.1, 0.4], [0.0, 1.3], [0.1, 0.6], [0.2, 1.9], [0.3, 0.8],
  [0.4, 1.5], [0.5, 0.4], [0.6, 1.1], [0.7, 2.2], [0.8, 0.7], [0.9, 1.6], [1.1, 0.9],
  [1.2, 1.4], [1.3, 0.5], [-1.4, 1.7], [-1.2, 2.4], [-0.7, 2.8], [-0.2, 3.1], [0.3, 2.7],
  [0.9, 2.5], [1.3, 1.9], [-2.1, 0.9], [-2.6, 1.3], [-1.8, 1.5], [-1.6, 0.7], [1.7, 0.8],
  [2.0, 1.4], [2.4, 1.1], [2.9, 1.6], [1.6, 1.7], [-2.3, 1.7], [-0.95, 2.1], [0.55, 2.9],
  [-0.15, 0.95], [0.18, 2.45], [-1.05, 0.65], [1.05, 0.55], [-0.45, 1.85], [0.75, 1.25],
]

const VOLCANO_DOWN_POINTS = [
  [-1.8, 2.6], [-2.0, 3.4], [-2.2, 2.9], [-2.4, 4.3], [-2.7, 3.6], [-2.9, 5.1],
  [-3.1, 4.5], [-3.2, 6.2], [-3.5, 7.8], [-3.8, 5.8], [-4.1, 4.9], [-2.1, 5.4],
  [-2.6, 6.5], [-1.7, 3.8],
]

const VOLCANO_UP_POINTS = [
  [1.7, 2.8], [1.9, 3.6], [2.1, 2.7], [2.2, 4.5], [2.5, 3.9], [2.7, 6.2],
  [2.9, 5.0], [3.1, 4.1], [3.3, 6.9], [3.5, 5.7], [3.8, 7.4], [4.1, 8.8],
  [4.3, 6.6], [2.0, 5.3], [2.4, 7.1], [3.6, 4.6], [1.8, 4.9], [3.2, 7.9],
]

function HotspotRing({ active, x, y, width, height, rx = 8 }) {
  if (!active) return null
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={rx}
      fill="rgba(0, 114, 178, 0.07)"
      stroke={OI.blue}
      strokeWidth="2.2"
      strokeDasharray="6 4"
      pointerEvents="none"
    />
  )
}

function CrisprSlideSvg({ mode, activeHotspot }) {
  if (mode === 'before') {
    const bulletBlocks = [
      [
        'Primary human hepatocytes (n = 6 donors) were',
        'nucleofected with Cas9 RNP at 1:1.2 molar ratio.',
      ],
      [
        'Amplicon deep sequencing at PCSK9 exon 1 and top',
        'predicted homologous off-target locus OT-1.',
      ],
      [
        'Wild-Type SpCas9 reached 82.14% on-target indels',
        'with 4.21% off-target cleavage across 6 donors.',
      ],
      [
        'SpCas9-HF1 reduced off-target cleavage to 0.62%',
        'while lowering on-target editing to 61.08%.',
      ],
      [
        'Evolved eSpCas9-v3 kept 78.31% on-target editing',
        'with 0.30% off-target cuts (p < 0.001, ANOVA).',
      ],
    ]
    return (
      <svg viewBox="0 0 800 305" width="100%" style={{ display: 'block', maxHeight: '100%' }} role="img" aria-label="Before CRISPR slide with cluttered text wall and 3D red-green bar chart">
        {/* Left cluttered bullet dump */}
        <rect x="8" y="8" width="356" height="288" rx="4" fill="#FFFDF7" stroke="#CBD5E1" strokeWidth="1" />
        <text x="20" y="28" fontSize="11" fontWeight="700" fill="#475569">EXPERIMENTAL OVERVIEW &amp; FINDINGS:</text>
        {bulletBlocks.map((lines, i) => (
          <g key={i}>
            <circle cx="24" cy={50 + i * 48} r="2.5" fill="#475569" />
            <text x="34" y={53 + i * 48} fontSize="10" fill="#334155">{lines[0]}</text>
            <text x="34" y={68 + i * 48} fontSize="10" fill="#334155">{lines[1]}</text>
          </g>
        ))}

        {/* Right cluttered 3D red-green chart */}
        <rect x="378" y="8" width="414" height="288" fill="#F3F4F6" stroke="#1F2937" strokeWidth="1.8" />
        <text x="585" y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#111827">EDITING EFFICIENCY (%) - ALL VARIANTS</text>

        {/* Heavy horizontal + vertical black gridlines */}
        {[0, 20, 40, 60, 80, 100].map((v) => {
          const y = 250 - v * 2.0
          return (
            <g key={v}>
              <line x1="422" y1={y} x2="776" y2={y} stroke="#4B5563" strokeWidth="0.9" />
              <text x="416" y={y + 3} textAnchor="end" fontSize="9.5" fill="#111827">{v}%</text>
            </g>
          )
        })}
        {[422, 540, 658, 776].map((x) => (
          <line key={x} x1={x} y1="50" x2={x} y2="250" stroke="#6B7280" strokeWidth="0.8" />
        ))}

        {/* 3D clustered red + neon-green bars on one single 0-100 scale */}
        {[
          { label: 'WT SpCas9', x: 446, on: 82, off: 4.2 },
          { label: 'SpCas9-HF1', x: 564, on: 61, off: 0.6 },
          { label: 'eSpCas9-v3', x: 682, on: 78, off: 0.3 },
        ].map((row) => {
          const onH = row.on * 2.0
          const offH = Math.max(2, row.off * 2.0)
          return (
            <g key={row.label}>
              {/* Red 3D bar (on-target) */}
              <rect x={row.x} y={250 - onH} width="32" height={onH} fill="#DC2626" stroke="#7F1D1D" />
              <polygon
                points={`${row.x + 32},${250 - onH} ${row.x + 41},${242 - onH} ${row.x + 41},242 ${row.x + 32},250`}
                fill="#991B1B"
              />
              <polygon
                points={`${row.x},${250 - onH} ${row.x + 9},${242 - onH} ${row.x + 41},${242 - onH} ${row.x + 32},${250 - onH}`}
                fill="#F87171"
              />
              {/* Green 3D bar (off-target crushed to tiny stub!) */}
              <rect x={row.x + 38} y={250 - offH} width="26" height={offH} fill="#16A34A" stroke="#14532D" />
              <polygon
                points={`${row.x + 64},${250 - offH} ${row.x + 71},${245 - offH} ${row.x + 71},245 ${row.x + 64},250`}
                fill="#15803D"
              />
              <text x={row.x + 32} y="268" textAnchor="middle" fontSize="10" fontWeight="700" fill="#111827">{row.label}</text>
            </g>
          )
        })}

        {/* Boxed legend covering top right */}
        <rect x="650" y="54" width="120" height="44" fill="#FFFFFF" stroke="#111827" strokeWidth="1" />
        <rect x="658" y="63" width="10" height="10" fill="#DC2626" />
        <text x="673" y="72" fontSize="9.5" fill="#111827">On-Target (%)</text>
        <rect x="658" y="80" width="10" height="10" fill="#16A34A" />
        <text x="673" y="89" fontSize="9.5" fill="#111827">Off-Target (%)</text>

        <text x="585" y="287" textAnchor="middle" fontSize="9.5" fill="#991B1B" fontWeight="600">
          Off-target bars (0.3% vs 4.2%) vanish on 0-100% scale; red-green fails CVD
        </text>
      </svg>
    )
  }

  // AFTER: Clean Assertion-Evidence dual aligned panels with individual replicates + 95% CI whiskers
  const rows = [
    {
      name: 'Wild-Type SpCas9',
      y: 86,
      focal: false,
      onMean: 82,
      onCi: [77, 87],
      onDots: [78, 80, 82, 83, 84, 86],
      offMean: 4.2,
      offCi: [3.6, 4.8],
      offDots: [3.7, 3.9, 4.1, 4.3, 4.5, 4.7],
    },
    {
      name: 'SpCas9-HF1',
      y: 152,
      focal: false,
      onMean: 61,
      onCi: [55, 67],
      onDots: [56, 58, 60, 62, 64, 66],
      offMean: 0.6,
      offCi: [0.4, 0.8],
      offDots: [0.45, 0.52, 0.58, 0.62, 0.69, 0.74],
    },
    {
      name: 'eSpCas9-v3',
      y: 218,
      focal: true,
      onMean: 78,
      onCi: [73, 83],
      onDots: [74, 76, 77, 79, 80, 82],
      offMean: 0.3,
      offCi: [0.2, 0.4],
      offDots: [0.22, 0.26, 0.29, 0.31, 0.35, 0.37],
    },
  ]
  const yJitters = [-8, -4, 1, -6, 5, 8]
  const onX = (pct) => 170 + pct * 2.55
  const offX = (pct) => 514 + pct * 42

  return (
    <svg viewBox="0 0 800 305" width="100%" style={{ display: 'block', maxHeight: '100%' }} role="img" aria-label="Redesigned CRISPR-Cas9 dual aligned strip and dot plot showing 14-fold lower off-target edits for eSpCas9-v3">
      {/* Panel headers */}
      <text x="170" y="26" fontSize="13.5" fontWeight="700" fill={OI.ink}>On-Target Editing (%)</text>
      <text x="330" y="26" fontSize="11" fill={OI.slate}>Higher is better</text>

      <text x="514" y="26" fontSize="13.5" fontWeight="700" fill={OI.ink}>Off-Target Cleavage (%)</text>
      <text x="688" y="26" fontSize="11" fill={OI.slate}>Lower is safer</text>

      {/* Left panel subtle vertical gridlines */}
      {[0, 25, 50, 75, 100].map((v) => {
        const x = onX(v)
        return (
          <g key={v}>
            <line x1={x} y1="42" x2={x} y2="254" stroke={v === 0 ? '#64748B' : '#E2E8F0'} strokeWidth={v === 0 ? 1.4 : 1} />
            <text x={x} y="270" textAnchor="middle" fontSize="11" fill={OI.slate}>{v}%</text>
          </g>
        )
      })}

      {/* Right panel subtle vertical gridlines */}
      {[0, 1, 2, 3, 4, 5].map((v) => {
        const x = offX(v)
        return (
          <g key={v}>
            <line x1={x} y1="42" x2={x} y2="254" stroke={v === 0 ? '#64748B' : '#E2E8F0'} strokeWidth={v === 0 ? 1.4 : 1} />
            <text x={x} y="270" textAnchor="middle" fontSize="11" fill={OI.slate}>{v}%</text>
          </g>
        )
      })}

      {/* Focal row subtle highlight ribbon */}
      <rect x="10" y="186" width="780" height="62" rx="8" fill="#F0F7FC" />

      {rows.map((row) => (
        <g key={row.name}>
          <text
            x="156"
            y={row.y + 4}
            textAnchor="end"
            fontSize="13"
            fontWeight={row.focal ? '700' : '500'}
            fill={row.focal ? OI.blue : OI.slateDark}
          >
            {row.name}
          </text>

          {/* Left panel bar + CI + individual donor dots */}
          <rect
            x={onX(0)}
            y={row.y - 14}
            width={onX(row.onMean) - onX(0)}
            height="28"
            rx="4"
            fill={row.focal ? 'rgba(0, 114, 178, 0.16)' : '#EEF2F6'}
            stroke={row.focal ? OI.blue : '#CBD5E1'}
            strokeWidth={row.focal ? 1.5 : 1}
          />
          {/* 95% CI whisker */}
          <line x1={onX(row.onCi[0])} y1={row.y} x2={onX(row.onCi[1])} y2={row.y} stroke={row.focal ? OI.ink : OI.slateDark} strokeWidth="2" />
          <line x1={onX(row.onCi[0])} y1={row.y - 5} x2={onX(row.onCi[0])} y2={row.y + 5} stroke={row.focal ? OI.ink : OI.slateDark} strokeWidth="1.6" />
          <line x1={onX(row.onCi[1])} y1={row.y - 5} x2={onX(row.onCi[1])} y2={row.y + 5} stroke={row.focal ? OI.ink : OI.slateDark} strokeWidth="1.6" />

          {row.onDots.map((d, idx) => {
            const cx = onX(d)
            const cy = row.y + yJitters[idx]
            return row.focal ? (
              <polygon
                key={idx}
                points={`${cx},${cy - 4.5} ${cx + 4.2},${cy + 3.5} ${cx - 4.2},${cy + 3.5}`}
                fill={OI.blue}
                stroke="#FFFFFF"
                strokeWidth="0.8"
              />
            ) : (
              <circle key={idx} cx={cx} cy={cy} r="3.4" fill="#FFFFFF" stroke={OI.slate} strokeWidth="1.5" />
            )
          })}
          <text
            x={onX(row.onCi[1]) + 10}
            y={row.y + 4}
            fontSize="13"
            fontWeight="700"
            fill={row.focal ? OI.blue : OI.slate}
          >
            {row.onMean}%
          </text>

          {/* Right panel bar + CI + donor dots */}
          <rect
            x={offX(0)}
            y={row.y - 14}
            width={Math.max(8, offX(row.offMean) - offX(0))}
            height="28"
            rx="4"
            fill={row.focal ? 'rgba(0, 158, 115, 0.22)' : '#EEF2F6'}
            stroke={row.focal ? OI.teal : '#CBD5E1'}
            strokeWidth={row.focal ? 1.5 : 1}
          />
          <line x1={offX(row.offCi[0])} y1={row.y} x2={offX(row.offCi[1])} y2={row.y} stroke={row.focal ? OI.ink : OI.slateDark} strokeWidth="2" />
          {row.offDots.map((d, idx) => {
            const cx = offX(d)
            const cy = row.y + yJitters[idx]
            return row.focal ? (
              <polygon
                key={idx}
                points={`${cx},${cy - 4.5} ${cx + 4.5},${cy} ${cx},${cy + 4.5} ${cx - 4.5},${cy}`}
                fill={OI.teal}
                stroke="#FFFFFF"
                strokeWidth="0.7"
              />
            ) : (
              <circle key={idx} cx={cx} cy={cy} r="3.3" fill="#FFFFFF" stroke={OI.slate} strokeWidth="1.5" />
            )
          })}
          <text
            x={offX(row.offCi[1]) + 10}
            y={row.y + 4}
            fontSize="13"
            fontWeight="700"
            fill={row.focal ? TEXT_TEAL : OI.slate}
          >
            {row.offMean}%
          </text>
        </g>
      ))}

      {/* 14x lower off-target callout connected cleanly between WT 4.2% and eSpCas9-v3 0.3% */}
      <circle cx="690" cy="103" r="3" fill={OI.teal} />
      <line x1="690" y1="103" x2="690" y2="196" stroke={OI.teal} strokeWidth="1.8" strokeDasharray="4 3" />
      <rect x="606" y="196" width="178" height="44" rx="8" fill="#ECFDF5" stroke={OI.teal} strokeWidth="1.6" />
      <text x="695" y="215" textAnchor="middle" fontSize="13" fontWeight="700" fill={TEXT_TEAL}>14x lower off-target</text>
      <text x="695" y="231" textAnchor="middle" fontSize="10.8" fill="#165C47">4.2% down to 0.3% (n = 6)</text>
      <line x1="606" y1="218" x2="582" y2="218" stroke={OI.teal} strokeWidth="1.8" strokeDasharray="4 3" />
      <polygon points="575,218 583,214 583,222" fill={OI.teal} />

      {/* Bottom uncertainty key */}
      <text x="400" y="294" textAnchor="middle" fontSize="10.8" fill={OI.slate}>
        Bars = donor mean · Whiskers = 95% CI · Open circles = baseline donors · Triangles/diamonds = eSpCas9-v3
      </text>

      {/* Interactive Hotspot Highlights */}
      <HotspotRing active={activeHotspot === 'dual-panel'} x={162} y={8} width={624} height={268} />
      <HotspotRing active={activeHotspot === 'uncertainty'} x={304} y={56} width={134} height={192} />
      <HotspotRing active={activeHotspot === 'cvd-safe'} x={10} y={184} width={780} height={66} />
    </svg>
  )
}

function TypographyContrastSlideSvg({ mode, polarity, activeHotspot }) {
  if (mode === 'before') {
    return (
      <svg viewBox="0 0 800 305" width="100%" style={{ display: 'block', maxHeight: '100%' }} role="img" aria-label="Before slide illustrating ALL CAPS, red-on-green low contrast, yellow-on-white failure, and bottom caption overlap">
        {/* Centered ALL CAPS wall */}
        <rect x="18" y="8" width="764" height="44" fill="#E5E7EB" stroke="#9CA3AF" />
        <text x="400" y="26" textAnchor="middle" fontSize="11" fontWeight="400" fill="#6B7280" letterSpacing="1.6">
          COMPREHENSIVE QUARTERLY OVERVIEW OF OPTICAL CONTRAST AND READABILITY FACTORS
        </text>
        <text x="400" y="42" textAnchor="middle" fontSize="10" fontWeight="300" fill="#9CA3AF" letterSpacing="1.2">
          PREPARED FOR GENERAL LECTURE HALL DISTRIBUTION WITH STANDARD DEFAULT THEME TEMPLATES
        </text>

        {/* Red text on bright green alert box (fails deuteranopia + contrast!) */}
        <rect x="24" y="68" width="340" height="72" rx="4" fill="#4ADE80" stroke="#16A34A" strokeWidth="2" />
        <text x="194" y="96" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#DC2626">
          CRITICAL STATUS: RED ON GREEN
        </text>
        <text x="194" y="118" textAnchor="middle" fontSize="10.5" fill="#B91C1C">
          COLLAPSES INTO ONE MUDDY OLIVE UNDER DEUTERANOPIA
        </text>

        {/* Washed-out pale text on white box (1.3:1 contrast failure) */}
        <rect x="386" y="68" width="388" height="72" rx="4" fill="#FFFFFF" stroke="#D1D5DB" strokeDasharray="3 3" />
        <text x="580" y="98" textAnchor="middle" fontSize="14" fontWeight="700" fill="#D5DEE8">
          KEY FINDING IN PALE GRAY ON WHITE (1.3:1)
        </text>
        <text x="580" y="120" textAnchor="middle" fontSize="10" fill="#CBD5E1">
          Thin light gray subtitle washes out completely under projector lighting
        </text>

        {/* Misaligned dense text + clutter boxes */}
        <rect x="44" y="156" width="220" height="84" fill="#F1F5F9" stroke="#94A3B8" />
        <text x="54" y="176" fontSize="9" fill="#475569">ALL CAPS JUSTIFIED PARAGRAPH TEXT</text>
        <text x="54" y="191" fontSize="9" fill="#475569">FLATTENS WORD SHAPES AND CREATES</text>
        <text x="54" y="206" fontSize="9" fill="#475569">IRREGULAR WHITESPACE RIVERS THAT</text>
        <text x="54" y="221" fontSize="9" fill="#475569">SLOW READING SPEED BY 13-14%.</text>

        <rect x="294" y="164" width="215" height="78" fill="#FEE2E2" stroke="#EF4444" />
        <circle cx="322" cy="196" r="10" fill="#DC2626" />
        <circle cx="352" cy="196" r="10" fill="#16A34A" />
        <circle cx="382" cy="196" r="10" fill="#94A3B8" />
        <text x="310" y="226" fontSize="9.5" fill="#991B1B">Hue-only status dots (no labels)</text>

        <rect x="536" y="152" width="236" height="90" fill="#E0E7FF" stroke="#6366F1" />
        <text x="550" y="174" fontSize="9" fill="#312E81">Random misalignment breaks the</text>
        <text x="550" y="188" fontSize="9" fill="#312E81">12-column grid and removes any</text>
        <text x="550" y="202" fontSize="9" fill="#312E81">consistent left return-sweep anchor.</text>
        <text x="550" y="224" fontSize="8.5" fill="#4338CA">Font size: 9 pt (fails 12m back row)</text>

        {/* Bottom caption occlusion hazard */}
        <text x="400" y="282" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#111827">
          CRITICAL CONCLUSION PLACED AT VERY BOTTOM EDGE OF SLIDE
        </text>
        <rect x="90" y="264" width="620" height="32" rx="4" fill="rgba(15, 23, 42, 0.84)" />
        <text x="400" y="284" textAnchor="middle" fontSize="11" fill="#F8FAFC">
          [Live Zoom / Auditorium Closed Captions cover the bottom 14% of the slide]
        </text>
      </svg>
    )
  }

  const isDark = polarity === 'dark'
  const surface = isDark ? '#1D2939' : '#F8FAFC'
  const border = isDark ? '#34455B' : '#CBD5E1'
  const ink = isDark ? '#F4F7FB' : '#0F172A'
  const sub = isDark ? '#B6C4D6' : '#475569'
  const accentA = isDark ? OI.sky : OI.blue
  const accentB = isDark ? OI.orange : OI.vermilion
  const accentC = isDark ? '#34D399' : OI.teal
  const pillBg = isDark ? 'rgba(86, 180, 233, 0.16)' : '#E8F2FA'
  const safeBg = isDark ? 'rgba(255, 255, 255, 0.05)' : '#F1F5F9'

  return (
    <svg viewBox="0 0 800 305" width="100%" style={{ display: 'block', maxHeight: '100%' }} role="img" aria-label="Redesigned typography, contrast, 60-30-10 color budget, and caption safe-zone slide">
      {/* Left column: 3 psychophysical benchmarks */}
      {/* Row 1: Sentence case vs ALL CAPS */}
      <rect x="16" y="10" width="448" height="72" rx="10" fill={surface} stroke={border} />
      <text x="32" y="33" fontSize="11" fontWeight="700" fill={sub} letterSpacing="0.8">WORD SILHOUETTE (TINKER, 1963)</text>
      <text x="32" y="61" fontSize="18" fontWeight="700" fill={ink}>Sentence case reads fast</text>
      <rect x="322" y="26" width="128" height="38" rx="8" fill={pillBg} stroke={accentA} strokeWidth="1.2" />
      <text x="386" y="44" textAnchor="middle" fontSize="13" fontWeight="700" fill={accentA}>+14% faster</text>
      <text x="386" y="58" textAnchor="middle" fontSize="9.8" fill={sub}>vs. ALL CAPS</text>

      {/* Row 2: Projection x-height */}
      <rect x="16" y="92" width="448" height="72" rx="10" fill={surface} stroke={border} />
      <text x="32" y="115" fontSize="11" fontWeight="700" fill={sub} letterSpacing="0.8">PROJECTION VISUAL ANGLE (LEGGE &amp; BIGELOW, 2011)</text>
      <text x="32" y="146" fontSize="22" fontWeight="700" fill={ink}>Aa 24 pt</text>
      <text x="148" y="144" fontSize="12" fill={sub}>clear at 12 m back row</text>
      <rect x="322" y="108" width="128" height="38" rx="8" fill={pillBg} stroke={accentA} strokeWidth="1.2" />
      <text x="386" y="126" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={accentA}>&gt;= 0.2 deg</text>
      <text x="386" y="140" textAnchor="middle" fontSize="9.8" fill={sub}>x-height floor</text>

      {/* Row 3: Dual-encoded WCAG AA+ Contrast */}
      <rect x="16" y="174" width="448" height="74" rx="10" fill={isDark ? '#0F172A' : '#FFFFFF'} stroke={border} />
      <text x="32" y="197" fontSize="11" fontWeight="700" fill={sub} letterSpacing="0.8">
        {isDark ? 'WCAG 2.2 AA+ · OKABE-ITO ON #0F172A' : 'WCAG 2.2 AA+ · OKABE-ITO ON #FFFFFF'}
      </text>
      <circle cx="42" cy="224" r="7" fill={accentA} />
      <text x="56" y="228" fontSize="12.5" fontWeight="700" fill={accentA}>
        {isDark ? 'Sky #56B4E9 (7.7:1)' : 'Blue #0072B2 (5.2:1)'}
      </text>
      <polygon points="242,216 250,231 234,231" fill={accentB} />
      <text x="258" y="228" fontSize="12.5" fontWeight="700" fill={isDark ? OI.orange : TEXT_VERMILION}>
        {isDark ? 'Orange #E69F00 (7.9:1)' : 'Vermilion #9A3412 (7.3:1)'}
      </text>

      {/* Right column: 60-30-10 Restraint + Polarity */}
      <rect x="482" y="10" width="302" height="122" rx="10" fill={surface} stroke={border} />
      <text x="498" y="34" fontSize="11" fontWeight="700" fill={sub} letterSpacing="0.8">60-30-10 COLOR BUDGET</text>
      {/* Stacked bar */}
      <rect x="498" y="48" width="162" height="26" rx="4" fill={isDark ? '#0F172A' : '#FFFFFF'} stroke={border} />
      <text x="579" y="65" textAnchor="middle" fontSize="11" fontWeight="700" fill={ink}>60% Canvas</text>
      <rect x="664" y="48" width="76" height="26" rx="4" fill={isDark ? '#475569' : '#CBD5E1'} />
      <text x="702" y="65" textAnchor="middle" fontSize="11" fontWeight="700" fill={isDark ? '#F8FAFC' : '#1E293B'}>30%</text>
      <rect x="744" y="48" width="24" height="26" rx="4" fill={accentA} />

      <text x="498" y="96" fontSize="11.5" fill={ink}>60% calm background breathing room</text>
      <text x="498" y="114" fontSize="11.5" fill={sub}>30% slate structure · 10% single accent</text>

      {/* Room Polarity Selector Summary */}
      <rect x="482" y="144" width="302" height="104" rx="10" fill={surface} stroke={accentC} strokeWidth="1.5" />
      <text x="498" y="168" fontSize="11" fontWeight="700" fill={isDark ? '#34D399' : TEXT_TEAL} letterSpacing="0.8">
        ACTIVE POLARITY: {isDark ? 'DARK AUDITORIUM' : 'LIT SEMINAR ROOM'}
      </text>
      <text x="498" y="191" fontSize="12" fontWeight="600" fill={ink}>
        {isDark ? 'Ink-on-charcoal contrast: 16.0 : 1' : 'Ink-on-white contrast: 17.0 : 1'}
      </text>
      <text x="498" y="211" fontSize="11" fill={sub}>
        {isDark
          ? 'Best for darkened halls, fluorescence & MRI'
          : 'Best for sunlit classrooms & daytime Zoom'}
      </text>
      <text x="498" y="230" fontSize="10.5" fill={sub}>
        Target &gt;= 7:1 to survive 40% projector washout
      </text>

      {/* Bottom 14% Caption Safe Zone */}
      <rect x="16" y="262" width="768" height="34" rx="6" fill={safeBg} stroke={border} strokeDasharray="6 4" />
      <text x="400" y="283" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={sub}>
        Caption Safe Zone (bottom 14% kept clear of live closed captions &amp; auditorium sightlines)
      </text>

      {/* Interactive Hotspot Rings */}
      <HotspotRing active={activeHotspot === 'sentence-case'} x={12} y={6} width={456} height={162} />
      <HotspotRing active={activeHotspot === 'polarity'} x={478} y={140} width={310} height={112} />
      <HotspotRing active={activeHotspot === 'budget'} x={478} y={6} width={310} height={130} />
      <HotspotRing active={activeHotspot === 'safe-zone'} x={12} y={258} width={776} height={42} />
    </svg>
  )
}

function KaplanMeierSlideSvg({ mode, activeHotspot }) {
  if (mode === 'before') {
    const rainbowCurves = [
      { color: '#EF4444', pts: '74,30 140,48 210,74 300,104 410,130 560,152 690,164', label: 'Arm A + Biomarker+' },
      { color: '#22C55E', pts: '74,30 130,58 195,94 285,126 390,156 540,174 690,184', label: 'Arm B + Biomarker+' },
      { color: '#EAB308', pts: '74,30 120,66 180,108 265,138 370,164 510,180 690,190', label: 'Arm A + Age > 65' },
      { color: '#06B6D4', pts: '74,30 150,42 225,84 315,112 430,144 570,168 690,176', label: 'Arm A + ECOG 0' },
      { color: '#EC4899', pts: '74,30 112,72 172,118 255,152 350,178 490,192 690,202', label: 'Arm B + ECOG 1' },
      { color: '#F97316', pts: '74,30 138,54 202,88 292,118 400,146 530,166 690,178', label: 'Arm B + Stage IIIB' },
    ]
    return (
      <svg viewBox="0 0 800 315" width="100%" style={{ display: 'block', maxHeight: '100%' }} role="img" aria-label="Before Kaplan-Meier figure with 6 overlapping rainbow curves, heavy gridlines, and unreadable risk table">
        <rect x="74" y="20" width="632" height="196" fill="#F9FAFB" stroke="#111827" strokeWidth="1.5" />
        {[0, 25, 50, 75, 100].map((v) => {
          const y = 216 - v * 1.86
          return (
            <g key={v}>
              <line x1="74" y1={y} x2="706" y2={y} stroke="#9CA3AF" strokeWidth="0.9" />
              <text x="66" y={y + 3} textAnchor="end" fontSize="9.5" fill="#111827">{v}%</text>
            </g>
          )
        })}
        {[0, 6, 12, 18, 24, 30, 36].map((m) => {
          const x = 74 + (m / 36) * 616
          return (
            <g key={m}>
              <line x1={x} y1="20" x2={x} y2="216" stroke="#9CA3AF" strokeWidth="0.8" />
              <text x={x} y="230" textAnchor="middle" fontSize="9.5" fill="#111827">{m}</text>
            </g>
          )
        })}
        {rainbowCurves.map((c) => (
          <polyline key={c.label} points={c.pts} fill="none" stroke={c.color} strokeWidth="2.2" />
        ))}
        {/* Dense boxed legend overlapping upper-right curves */}
        <rect x="526" y="26" width="172" height="106" fill="rgba(255,255,255,0.92)" stroke="#111827" />
        {rainbowCurves.map((c, idx) => (
          <g key={c.label}>
            <line x1="534" y1={40 + idx * 15} x2="554" y2={40 + idx * 15} stroke={c.color} strokeWidth="2.4" />
            <text x="560" y={43 + idx * 15} fontSize="8.8" fill="#111827">{c.label}</text>
          </g>
        ))}
        {/* Raw statistical string buried in bottom-left */}
        <rect x="82" y="182" width="218" height="26" fill="#FFFFFF" stroke="#4B5563" />
        <text x="90" y="198" fontSize="8.5" fill="#111827">HR=0.62, 95%CI(0.45-0.86), log-rank p=0.0038</text>

        {/* Microscopic unreadable 6-row risk table */}
        <text x="14" y="250" fontSize="8" fontWeight="700" fill="#374151">No. at Risk (illegible 7pt):</text>
        {['ArmA+BM+: 48 41 34 27 21 15 11', 'ArmB+BM+: 46 37 25 18 13 9 6', 'ArmA>65 : 42 35 28 22 17 12 8', 'ArmB>65 : 44 33 21 14 10 7 5'].map((t, i) => (
          <text key={t} x="14" y={263 + i * 11} fontSize="7.6" fontFamily="monospace" fill="#4B5563">{t}  |  {t}</text>
        ))}
      </svg>
    )
  }

  // AFTER: Clean 2-curve Kaplan-Meier with 95% CI, direct labels, 50% median callout, and 4-timepoint at-risk strip
  const mx = (mo) => 140 + (mo / 36) * 420
  const sy = (pct) => 210 - (pct / 100) * 186

  const toStepPoints = (pairs) => {
    const out = []
    for (let i = 0; i < pairs.length; i += 1) {
      const [m, p] = pairs[i]
      if (i > 0) out.push(`${mx(m).toFixed(1)},${sy(pairs[i - 1][1]).toFixed(1)}`)
      out.push(`${mx(m).toFixed(1)},${sy(p).toFixed(1)}`)
    }
    return out.join(' ')
  }

  const ctrlPairs = [
    [0, 100], [3, 90], [6, 74], [9, 59], [11.2, 50], [15, 38], [18, 31], [24, 25], [30, 22], [36, 20],
  ]
  const trtPairs = [
    [0, 100], [3, 96], [6, 88], [9, 79], [12, 71], [15, 60], [18.6, 50], [24, 46], [30, 43], [36, 41],
  ]

  const buildBandPolygon = (pairs, halfWidth) => {
    const top = pairs.map(([m, p]) => `${mx(m).toFixed(1)},${sy(Math.min(100, p + (m === 0 ? 0 : halfWidth))).toFixed(1)}`)
    const bot = [...pairs].reverse().map(([m, p]) => `${mx(m).toFixed(1)},${sy(Math.max(0, p - (m === 0 ? 0 : halfWidth))).toFixed(1)}`)
    return [...top, ...bot].join(' ')
  }

  const x112 = mx(11.2)
  const x186 = mx(18.6)
  const midGapX = (x112 + x186) / 2
  const y50 = sy(50)

  return (
    <svg viewBox="0 0 800 315" width="100%" style={{ display: 'block', maxHeight: '100%' }} role="img" aria-label="Redesigned Kaplan-Meier survival curve comparing Targeted Combo versus Standard Chemo with 7.4 month median gain">
      {/* Y-axis & light gridlines */}
      {[0, 25, 50, 75, 100].map((v) => {
        const y = sy(v)
        return (
          <g key={v}>
            <line
              x1="140"
              y1={y}
              x2="560"
              y2={y}
              stroke={v === 50 ? '#94A3B8' : v === 0 ? '#475569' : '#EEF2F6'}
              strokeWidth={v === 0 ? 1.4 : 1}
              strokeDasharray={v === 50 ? '5 4' : undefined}
            />
            <text x="130" y={y + 4} textAnchor="end" fontSize="11.5" fill={v === 50 ? OI.ink : OI.slate} fontWeight={v === 50 ? '700' : '400'}>
              {v}%
            </text>
          </g>
        )
      })}
      <line x1="140" y1="24" x2="140" y2="210" stroke="#475569" strokeWidth="1.4" />
      <text x="76" y="118" textAnchor="middle" fontSize="12" fontWeight="600" fill={OI.slateDark} transform="rotate(-90 76 118)">
        Overall Survival (%)
      </text>

      {/* X-axis ticks */}
      {[0, 12, 24, 36].map((m) => (
        <g key={m}>
          <line x1={mx(m)} y1="210" x2={mx(m)} y2="216" stroke="#475569" strokeWidth="1.2" />
          <text x={mx(m)} y="232" textAnchor="middle" fontSize="11.5" fill={OI.slateDark}>{m} mo</text>
        </g>
      ))}

      {/* 95% CI translucent ribbons */}
      <polygon points={buildBandPolygon(ctrlPairs, 7.5)} fill="rgba(100, 116, 139, 0.14)" />
      <polygon points={buildBandPolygon(trtPairs, 7.5)} fill="rgba(86, 180, 233, 0.24)" />

      {/* Curves: Control dashed gray, Treatment solid Okabe-Ito Blue */}
      <polyline points={toStepPoints(ctrlPairs)} fill="none" stroke={OI.slate} strokeWidth="2.6" strokeDasharray="7 4" />
      <polyline points={toStepPoints(trtPairs)} fill="none" stroke={OI.blue} strokeWidth="3.6" />

      {/* 50% Median drop-lines & gap arrow */}
      <line x1={x112} y1={y50} x2={x112} y2="210" stroke={OI.slate} strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1={x186} y1={y50} x2={x186} y2="210" stroke={OI.blue} strokeWidth="1.8" strokeDasharray="3 3" />
      <circle cx={x112} cy={y50} r="4.2" fill={OI.slate} />
      <circle cx={x186} cy={y50} r="4.8" fill={OI.blue} />
      <line x1={x112 + 6} y1={y50} x2={x186 - 6} y2={y50} stroke={OI.blue} strokeWidth="2.4" />
      <polygon points={`${x186 - 5},${y50} ${x186 - 13},${y50 - 4.5} ${x186 - 13},${y50 + 4.5}`} fill={OI.blue} />

      <text x={x112 - 6} y="203" textAnchor="end" fontSize="11.5" fontWeight="700" fill={OI.slate}>11.2 mo</text>
      <text x={x186 + 7} y="203" textAnchor="start" fontSize="11.5" fontWeight="700" fill={OI.blue}>18.6 mo</text>

      {/* Median gain callout badge */}
      <rect x="358" y="30" width="202" height="50" rx="8" fill="#EDF5FC" stroke={OI.blue} strokeWidth="1.5" />
      <text x="459" y="51" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={OI.blue}>+7.4 mo median gain</text>
      <text x="459" y="69" textAnchor="middle" fontSize="11" fill={OI.slateDark}>HR 0.62 · log-rank p = 0.004</text>
      <path d={`M 358 56 Q 314 62 ${midGapX.toFixed(1)} 110`} fill="none" stroke={OI.blue} strokeWidth="1.4" strokeDasharray="4 3" />

      {/* Direct endpoint curve labels (zero legend ping-pong) */}
      <text x="574" y={sy(41) - 2} fontSize="13.5" fontWeight="700" fill={OI.blue}>Targeted Combo (n = 90)</text>
      <text x="574" y={sy(41) + 15} fontSize="11" fill={OI.slateDark}>Solid + 95% CI · 41% at 36 mo</text>

      <text x="574" y={sy(20) - 2} fontSize="13" fontWeight="700" fill={OI.slate}>Standard Chemo (n = 90)</text>
      <text x="574" y={sy(20) + 15} fontSize="11" fill={OI.slate}>Dashed + 95% CI · 20% at 36 mo</text>

      {/* Clean aligned Patients at Risk table */}
      <line x1="12" y1="246" x2="778" y2="246" stroke="#E2E8F0" strokeWidth="1" />
      <text x="12" y="264" fontSize="11" fontWeight="700" fill={OI.slateDark}>Patients at Risk</text>
      <text x="12" y="284" fontSize="11.5" fontWeight="700" fill={OI.blue}>Targeted Combo</text>
      <text x="12" y="302" fontSize="11.5" fontWeight="600" fill={OI.slate}>Standard Chemo</text>
      {[
        { m: 0, trt: 90, ctrl: 90 },
        { m: 12, trt: 64, ctrl: 44 },
        { m: 24, trt: 42, ctrl: 23 },
        { m: 36, trt: 26, ctrl: 12 },
      ].map((pt) => (
        <g key={pt.m}>
          <text x={mx(pt.m)} y="284" textAnchor="middle" fontSize="12" fontWeight="700" fill={OI.blue}>{pt.trt}</text>
          <text x={mx(pt.m)} y="302" textAnchor="middle" fontSize="12" fill={OI.slate}>{pt.ctrl}</text>
        </g>
      ))}

      <HotspotRing active={activeHotspot === 'ci-ribbons'} x={568} y={114} width={224} height={88} />
      <HotspotRing active={activeHotspot === 'median-drop'} x={214} y={24} width={350} height={190} />
      <HotspotRing active={activeHotspot === 'at-risk'} x={8} y={248} width={576} height={62} />
    </svg>
  )
}

function TailLatencySlideSvg({ mode, activeHotspot }) {
  if (mode === 'before') {
    const rows = [
      ['p10', '8.214', '9.103', '9.882', '10.941'],
      ['p25', '10.118', '11.004', '11.740', '13.402'],
      ['p50', '11.402', '12.911', '14.120', '18.209'],
      ['p75', '15.204', '17.801', '21.339', '34.881'],
      ['p90', '18.902', '24.410', '33.128', '118.404'],
      ['p95', '21.113', '29.880', '41.902', '242.771'],
      ['p99', '24.301', '35.120', '48.204', '420.119'],
      ['p99.9', '31.902', '49.302', '89.110', '812.640'],
    ]
    return (
      <svg viewBox="0 0 800 310" width="100%" style={{ display: 'block', maxHeight: '100%' }} role="img" aria-label="Before tail latency slide showing misleading green average bar chart and dense Prometheus quantile table">
        {/* Left: misleading dual-bar average chart */}
        <rect x="14" y="12" width="356" height="284" rx="6" fill="#F9FAFB" stroke="#374151" strokeWidth="1.4" />
        <text x="192" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#111827">MEAN CHECKOUT LATENCY (ms)</text>
        <rect x="64" y="46" width="256" height="26" rx="4" fill="#DCFCE7" stroke="#16A34A" />
        <text x="192" y="63" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803D">STATUS: GREEN - WELL BELOW 50 ms SLA</text>

        <line x1="60" y1="234" x2="340" y2="234" stroke="#111827" strokeWidth="1.4" />
        <line x1="60" y1="90" x2="60" y2="234" stroke="#111827" strokeWidth="1.4" />
        {/* Green Average bar: 19ms */}
        <rect x="108" y="182" width="66" height="52" fill="#16A34A" stroke="#14532D" />
        <text x="141" y="174" textAnchor="middle" fontSize="12" fontWeight="700" fill="#15803D">19 ms</text>
        <text x="141" y="252" textAnchor="middle" fontSize="10.5" fill="#111827">Average</text>
        {/* Red Target bar: 50ms */}
        <rect x="220" y="100" width="66" height="134" fill="#DC2626" stroke="#7F1D1D" />
        <text x="253" y="92" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B91C1C">50 ms</text>
        <text x="253" y="252" textAnchor="middle" fontSize="10.5" fill="#111827">SLA Target</text>
        <text x="192" y="282" textAnchor="middle" fontSize="9.5" fill="#991B1B" fontWeight="600">
          Average hides 420 ms timeouts experienced by peak shoppers!
        </text>

        {/* Right: dense raw Prometheus quantile table */}
        <rect x="386" y="12" width="400" height="284" rx="6" fill="#FFFFFF" stroke="#374151" strokeWidth="1.4" />
        <text x="586" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">RAW PROMETHEUS QUANTILE EXPORT (ms)</text>
        <rect x="398" y="46" width="376" height="24" fill="#E5E7EB" stroke="#374151" />
        {['Quantile', '20% CPU', '60% CPU', '75% CPU', '90% CPU'].map((h, i) => (
          <text key={h} x={412 + i * 74} y="62" fontSize="9.5" fontWeight="700" fill="#111827">{h}</text>
        ))}
        {rows.map((r, ri) => {
          const y = 70 + ri * 26
          return (
            <g key={r[0]}>
              <rect x="398" y={y} width="376" height="26" fill={ri % 2 ? '#F9FAFB' : '#FFFFFF'} stroke="#9CA3AF" strokeWidth="0.8" />
              {r.map((cell, ci) => (
                <text key={ci} x={412 + ci * 74} y={y + 17} fontSize="9.5" fontFamily="monospace" fill="#1F2937">{cell}</text>
              ))}
            </g>
          )
        })}
      </svg>
    )
  }

  // AFTER: Clean dual-curve p50 vs p99 queueing cliff
  const cx = (cpu) => 86 + ((cpu - 20) / 75) * 518
  const ly = (ms) => 252 - (ms / 500) * 218

  const p50Pts = [
    [20, 11], [35, 11.5], [50, 12], [65, 13], [75, 14], [82, 15.5], [88, 17], [92, 19],
  ].map(([c, m]) => `${cx(c).toFixed(1)},${ly(m).toFixed(1)}`).join(' ')

  const p99Pts = [
    [20, 20], [35, 23], [50, 28], [65, 36], [72, 43], [75, 48], [79, 88], [83, 168], [87, 290], [90, 420], [92, 482],
  ].map(([c, m]) => `${cx(c).toFixed(1)},${ly(m).toFixed(1)}`).join(' ')

  return (
    <svg viewBox="0 0 800 310" width="100%" style={{ display: 'block', maxHeight: '100%' }} role="img" aria-label="Redesigned tail latency chart showing flat p50 in gray and spiking p99 in vermilion past 75 percent CPU load">
      {/* Saturation Cliff shaded zone (>75% CPU) */}
      <rect x={cx(75)} y="34" width={cx(95) - cx(75)} height="218" fill="rgba(213, 94, 0, 0.09)" />
      <line x1={cx(75)} y1="34" x2={cx(75)} y2="252" stroke={OI.vermilion} strokeWidth="1.5" strokeDasharray="5 4" />
      <text x={(cx(75) + cx(95)) / 2} y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={TEXT_VERMILION}>
        Queueing Cliff (&gt;75% CPU)
      </text>

      {/* Horizontal gridlines + Y ticks */}
      {[0, 100, 200, 300, 400, 500].map((ms) => {
        const y = ly(ms)
        return (
          <g key={ms}>
            <line
              x1="86"
              y1={y}
              x2="604"
              y2={y}
              stroke={ms === 100 ? OI.slateDark : ms === 0 ? '#475569' : '#EEF2F6'}
              strokeWidth={ms === 100 ? 1.5 : ms === 0 ? 1.4 : 1}
              strokeDasharray={ms === 100 ? '6 4' : undefined}
            />
            <text x="76" y={y + 4} textAnchor="end" fontSize="11.5" fill={ms === 100 ? OI.ink : OI.slate} fontWeight={ms === 100 ? '700' : '400'}>
              {ms} ms
            </text>
          </g>
        )
      })}
      <line x1="86" y1="34" x2="86" y2="252" stroke="#475569" strokeWidth="1.4" />
      <text x="20" y="144" textAnchor="middle" fontSize="12" fontWeight="600" fill={OI.slateDark} transform="rotate(-90 20 144)">
        Response Latency (ms)
      </text>

      {/* X-axis ticks */}
      {[20, 40, 60, 75, 90].map((cpu) => (
        <g key={cpu}>
          <line x1={cx(cpu)} y1="252" x2={cx(cpu)} y2="258" stroke="#475569" strokeWidth="1.2" />
          <text x={cx(cpu)} y="274" textAnchor="middle" fontSize="11.5" fontWeight={cpu === 75 ? '700' : '400'} fill={cpu === 75 ? TEXT_VERMILION : OI.slateDark}>
            {cpu}%
          </text>
        </g>
      ))}
      <text x="345" y="296" textAnchor="middle" fontSize="12" fontWeight="600" fill={OI.slateDark}>
        CPU Utilization (%)
      </text>

      {/* Checkout Timeout SLA label */}
      <text x="98" y={ly(100) - 7} fontSize="11.5" fontWeight="700" fill={OI.slateDark}>
        Checkout Timeout SLA (100 ms)
      </text>

      {/* Recommended Autoscale Target at 65% CPU (right edge 446.8, >=19px clear left of 75% cliff at 465.9) */}
      <line x1={cx(65)} y1="82" x2={cx(65)} y2="252" stroke={OI.teal} strokeWidth="2" strokeDasharray="4 3" />
      <rect x={cx(65) - 114} y="46" width="164" height="36" rx="8" fill="#ECFDF5" stroke={OI.teal} strokeWidth="1.5" />
      <text x={cx(65) - 32} y="62" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={TEXT_TEAL}>Autoscale Target: 65%</text>
      <text x={cx(65) - 32} y="75" textAnchor="middle" fontSize="10" fill="#165C47">Safety buffer before cliff</text>

      {/* p50 & p99 curves */}
      <polyline points={p50Pts} fill="none" stroke={OI.slate} strokeWidth="2.8" strokeDasharray="7 4" />
      <polyline points={p99Pts} fill="none" stroke={OI.vermilion} strokeWidth="3.8" />

      {/* Highlight point at 90% CPU / 420 ms */}
      <circle cx={cx(90)} cy={ly(420)} r="6" fill={OI.vermilion} stroke="#FFFFFF" strokeWidth="2" />
      <circle cx={cx(90)} cy={ly(18)} r="4.5" fill={OI.slate} stroke="#FFFFFF" strokeWidth="1.5" />

      {/* Direct right-hand series callouts */}
      <rect x="616" y="42" width="174" height="72" rx="8" fill="#FFF7ED" stroke={OI.vermilion} strokeWidth="1.5" />
      <text x="628" y="64" fontSize="13.5" fontWeight="700" fill={TEXT_VERMILION}>p99 (Slowest 1%)</text>
      <text x="628" y="83" fontSize="12" fontWeight="700" fill={OI.ink}>420 ms at 90% CPU</text>
      <text x="628" y="100" fontSize="11" fill={TEXT_VERMILION}>30x jump vs. median</text>

      <text x="620" y="236" fontSize="13" fontWeight="700" fill={OI.slate}>p50 (Median)</text>
      <text x="620" y="253" fontSize="11" fill={OI.slate}>Dashed · flat at 14-18 ms</text>

      <HotspotRing active={activeHotspot === 'tails'} x={548} y={36} width={246} height={228} />
      <HotspotRing active={activeHotspot === 'cliff'} x={cx(75) - 4} y={8} width={cx(95) - cx(75) + 8} height={248} />
      <HotspotRing active={activeHotspot === 'decision'} x={90} y={42} width={364} height={176} />
      <HotspotRing active={activeHotspot === 'linear'} x={10} y={26} width={80} height={236} />
    </svg>
  )
}

function VolcanoPlotSlideSvg({ mode, activeHotspot }) {
  if (mode === 'before') {
    const px = (fc) => 410 + fc * 68
    const py = (lp) => 248 - lp * 22
    const noisyLabels = [
      ['IL6', 4.1, 8.8], ['CXCL8', 3.8, 7.6], ['TNF', 3.5, 6.2], ['NFKB1', 3.1, 7.0],
      ['STAT3', 2.7, 6.2], ['CCL2', 3.6, 5.4], ['PTGS2', 2.9, 5.2], ['IL1B', 4.2, 6.7],
      ['SOD2', 2.4, 6.9], ['JUNB', 2.2, 4.7], ['FOXP3', -3.5, 7.8], ['CTLA4', -3.2, 6.4],
      ['IL2RA', -3.7, 5.9], ['IKZF2', -2.8, 6.6], ['TIGIT', -2.9, 5.1], ['TGFB1', -2.4, 4.5],
      ['SMAD3', -2.1, 5.5], ['CCR4', -3.1, 4.4],
    ]
    return (
      <svg viewBox="0 0 800 310" width="100%" style={{ display: 'block', maxHeight: '100%' }} role="img" aria-label="Before volcano plot showing default red-green scatter and colliding gene labels">
        <rect x="66" y="16" width="712" height="238" fill="#E5E7EB" stroke="#111827" strokeWidth="1.2" />
        {[0, 2, 4, 6, 8, 10].map((v) => (
          <g key={v}>
            <line x1="66" y1={py(v)} x2="778" y2={py(v)} stroke="#FFFFFF" strokeWidth="1.2" />
            <text x="58" y={py(v) + 3} textAnchor="end" fontSize="9" fill="#111827">{v}</text>
          </g>
        ))}
        {[-4, -2, 0, 2, 4].map((fc) => (
          <g key={fc}>
            <line x1={px(fc)} y1="16" x2={px(fc)} y2="254" stroke="#FFFFFF" strokeWidth="1.2" />
            <text x={px(fc)} y="268" textAnchor="middle" fontSize="9" fill="#111827">{fc}</text>
          </g>
        ))}
        {VOLCANO_BG_POINTS.map(([fc, lp], i) => (
          <circle key={`b${i}`} cx={px(fc)} cy={py(lp)} r="3.2" fill="#4B5563" />
        ))}
        {VOLCANO_DOWN_POINTS.map(([fc, lp], i) => (
          <circle key={`d${i}`} cx={px(fc)} cy={py(lp)} r="3.8" fill="#16A34A" />
        ))}
        {VOLCANO_UP_POINTS.map(([fc, lp], i) => (
          <circle key={`u${i}`} cx={px(fc)} cy={py(lp)} r="3.8" fill="#DC2626" />
        ))}
        {noisyLabels.map(([name, fc, lp]) => (
          <text key={name} x={px(fc) + 3} y={py(lp) - 2} fontSize="9" fontWeight="700" fill="#111827">
            {name}
          </text>
        ))}
        {/* Boxed legend covering top-left quadrant */}
        <rect x="76" y="24" width="128" height="62" fill="rgba(255,255,255,0.9)" stroke="#111827" />
        <circle cx="90" cy="39" r="4" fill="#DC2626" />
        <text x="100" y="42" fontSize="9" fill="#111827">UP (padj&lt;0.01)</text>
        <circle cx="90" cy="55" r="4" fill="#16A34A" />
        <text x="100" y="58" fontSize="9" fill="#111827">DOWN (padj&lt;0.01)</text>
        <circle cx="90" cy="71" r="4" fill="#4B5563" />
        <text x="100" y="74" fontSize="9" fill="#111827">NS</text>

        <text x="422" y="286" textAnchor="middle" fontSize="9.5" fill="#111827">log2FoldChange</text>
        <text x="20" y="136" textAnchor="middle" fontSize="9.5" fill="#111827" transform="rotate(-90 20 136)">-log10(padj)</text>
        <text x="422" y="301" textAnchor="middle" fontSize="9.5" fill="#991B1B" fontWeight="600">
          Red-green dots fail colorblindness; 18 colliding labels bury the pathway story
        </text>
      </svg>
    )
  }

  // AFTER: Clean Volcano Plot with muted gray background, Okabe-Ito Vermilion circles + Blue squares, and curated IL6, STAT3, FOXP3 labels
  const px = (fc) => 316 + fc * 48
  const py = (lp) => 242 - lp * 21.4

  return (
    <svg viewBox="0 0 800 310" width="100%" style={{ display: 'block', maxHeight: '100%' }} role="img" aria-label="Redesigned RNA-seq volcano plot highlighting upregulated IL6 and STAT3 in vermilion circles and downregulated FOXP3 in blue squares">
      {/* Subtle axis box lines */}
      <line x1="76" y1="242" x2="556" y2="242" stroke="#475569" strokeWidth="1.4" />
      <line x1="76" y1="24" x2="76" y2="242" stroke="#475569" strokeWidth="1.4" />

      {/* Center zero line & fold-change cutoffs */}
      <line x1={px(0)} y1="24" x2={px(0)} y2="242" stroke="#CBD5E1" strokeWidth="1.1" />
      <line x1={px(-1.5)} y1="24" x2={px(-1.5)} y2="242" stroke="#E2E8F0" strokeWidth="1.1" strokeDasharray="4 4" />
      <line x1={px(1.5)} y1="24" x2={px(1.5)} y2="242" stroke="#E2E8F0" strokeWidth="1.1" strokeDasharray="4 4" />

      {/* Significance threshold FDR < 0.01 */}
      <line x1="76" y1={py(2.0)} x2="556" y2={py(2.0)} stroke="#64748B" strokeWidth="1.3" strokeDasharray="5 4" />
      <text x="550" y={py(2.0) - 6} textAnchor="end" fontSize="11" fontWeight="700" fill={OI.slateDark}>FDR &lt; 0.01</text>

      {/* Y-axis ticks */}
      {[0, 2, 4, 6, 8, 10].map((v) => (
        <g key={v}>
          <line x1="71" y1={py(v)} x2="76" y2={py(v)} stroke="#475569" strokeWidth="1.1" />
          <text x="66" y={py(v) + 4} textAnchor="end" fontSize="11" fill={OI.slate}>{v}</text>
        </g>
      ))}
      <text x="22" y="134" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={OI.slateDark} transform="rotate(-90 22 134)">
        Statistical Confidence (-log10 adj. p)
      </text>

      {/* X-axis ticks & plain-English translation */}
      {[-4, -2, 0, 2, 4].map((fc) => (
        <g key={fc}>
          <line x1={px(fc)} y1="242" x2={px(fc)} y2="248" stroke="#475569" strokeWidth="1.1" />
          <text x={px(fc)} y="262" textAnchor="middle" fontSize="11" fill={OI.slateDark}>{fc > 0 ? `+${fc}` : fc}</text>
        </g>
      ))}
      <text x="316" y="280" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={OI.ink}>
        Expression Change (log2 Fold Change)
      </text>
      <text x="166" y="298" textAnchor="middle" fontSize="11" fontWeight="700" fill={OI.blue}>
        ← Lower in Stimulus
      </text>
      <text x="466" y="298" textAnchor="middle" fontSize="11" fontWeight="700" fill={TEXT_VERMILION}>
        Higher in Stimulus →
      </text>

      {/* Muted gray background genes */}
      {VOLCANO_BG_POINTS.map(([fc, lp], i) => (
        <circle key={`bg-${i}`} cx={px(fc)} cy={py(lp)} r="3.4" fill="#CBD5E1" opacity="0.78" />
      ))}

      {/* Downregulated cluster: Okabe-Ito Blue filled squares */}
      {VOLCANO_DOWN_POINTS.map(([fc, lp], i) => (
        <rect
          key={`dn-${i}`}
          x={px(fc) - 3.3}
          y={py(lp) - 3.3}
          width="6.6"
          height="6.6"
          rx="1"
          fill={OI.blue}
          opacity="0.88"
        />
      ))}

      {/* Upregulated cluster: Okabe-Ito Vermilion filled circles */}
      {VOLCANO_UP_POINTS.map(([fc, lp], i) => (
        <circle key={`up-${i}`} cx={px(fc)} cy={py(lp)} r="3.8" fill={OI.vermilion} opacity="0.9" />
      ))}

      {/* Curated Gene Callout 1: FOXP3 (-3.5, 7.8) */}
      <circle cx={px(-3.5)} cy={py(7.8)} r="8.5" fill="none" stroke={OI.blue} strokeWidth="2" />
      <line x1={px(-3.5) + 7} y1={py(7.8) - 5} x2={px(-2.4)} y2={py(8.8)} stroke={OI.blue} strokeWidth="1.5" />
      <rect x={px(-2.4)} y={py(9.55)} width="98" height="24" rx="6" fill="#EDF5FC" stroke={OI.blue} strokeWidth="1.2" />
      <text x={px(-2.4) + 49} y={py(9.55) + 16} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={OI.blue}>FOXP3 (-3.5)</text>

      {/* Curated Gene Callout 2: IL6 (+4.1, 8.8) */}
      <circle cx={px(4.1)} cy={py(8.8)} r="8.5" fill="none" stroke={OI.vermilion} strokeWidth="2" />
      <line x1={px(4.1) - 8} y1={py(8.8) - 2} x2="474" y2="46" stroke={OI.vermilion} strokeWidth="1.5" />
      <rect x="390" y="34" width="84" height="24" rx="6" fill="#FFF7ED" stroke={OI.vermilion} strokeWidth="1.2" />
      <text x="432" y="50" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={TEXT_VERMILION}>IL6 (+4.1)</text>

      {/* Curated Gene Callout 3: STAT3 (+2.7, 6.2) */}
      <circle cx={px(2.7)} cy={py(6.2)} r="8.5" fill="none" stroke={OI.vermilion} strokeWidth="2" />
      <line x1={px(2.7) - 7} y1={py(6.2) - 4} x2="416" y2="92" stroke={OI.vermilion} strokeWidth="1.5" />
      <rect x="322" y="80" width="94" height="24" rx="6" fill="#FFF7ED" stroke={OI.vermilion} strokeWidth="1.2" />
      <text x="369" y="96" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={TEXT_VERMILION}>STAT3 (+2.7)</text>

      {/* Right editorial pathway summary */}
      <rect x="576" y="24" width="212" height="222" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
      <text x="592" y="48" fontSize="11" fontWeight="700" fill={OI.slate} letterSpacing="0.7">PATHWAY SUMMARY</text>

      <circle cx="600" cy="76" r="5.5" fill={OI.vermilion} />
      <text x="614" y="80" fontSize="12.5" fontWeight="700" fill={TEXT_VERMILION}>Upregulated (284)</text>
      <text x="594" y="98" fontSize="11" fill={OI.slateDark}>IL6 &amp; STAT3 drive acute</text>
      <text x="594" y="113" fontSize="11" fill={OI.slateDark}>inflammatory signaling</text>

      <rect x="595" y="133" width="10" height="10" rx="1.5" fill={OI.blue} />
      <text x="614" y="142" fontSize="12.5" fontWeight="700" fill={OI.blue}>Downregulated (196)</text>
      <text x="594" y="160" fontSize="11" fill={OI.slateDark}>FOXP3 drop lifts</text>
      <text x="594" y="175" fontSize="11" fill={OI.slateDark}>regulatory T-cell brake</text>

      <circle cx="600" cy="204" r="5" fill="#CBD5E1" stroke="#94A3B8" />
      <text x="614" y="208" fontSize="12" fontWeight="600" fill={OI.slate}>Unchanged (13,720)</text>
      <text x="594" y="226" fontSize="10.8" fill={OI.slate}>Muted background context</text>

      <HotspotRing active={activeHotspot === 'axis-guide'} x={88} y={248} width={452} height={58} />
      <HotspotRing active={activeHotspot === 'gray-cloud'} x={242} y={170} width={154} height={74} />
      <HotspotRing active={activeHotspot === 'curated-genes'} x={136} y={24} width={394} height={134} />
      <HotspotRing active={activeHotspot === 'shape-color'} x={572} y={20} width={220} height={230} />
    </svg>
  )
}

function GridMultiplesSlideSvg({ mode, activeHotspot }) {
  if (mode === 'before') {
    const lines = [
      { name: 'CAISO', color: '#DC2626', pts: '86,136 220,148 360,174 500,196 636,204' },
      { name: 'ERCOT', color: '#16A34A', pts: '86,92 220,104 360,122 500,138 636,154' },
      { name: 'MISO', color: '#F97316', pts: '86,62 220,76 360,94 500,108 636,120' },
      { name: 'Nordics', color: '#06B6D4', pts: '86,216 220,219 360,222 500,225 636,228' },
      { name: 'PJM', color: '#EC4899', pts: '86,78 220,96 360,106 500,126 636,144' },
      { name: 'SPP', color: '#EAB308', pts: '86,104 220,118 360,132 500,152 636,166' },
    ]
    return (
      <svg viewBox="0 0 800 315" width="100%" style={{ display: 'block', maxHeight: '100%' }} role="img" aria-label="Before regional grid decarbonization slide with 6 overlapping rainbow lines and dual-y-axis bars">
        <rect x="76" y="20" width="600" height="218" fill="#F3F4F6" stroke="#111827" strokeWidth="1.5" />
        {/* Background dual-axis cost bars creating visual noise */}
        {[120, 260, 400, 540].map((x, i) => {
          const h = [62, 102, 134, 160][i]
          return <rect key={x} x={x} y={238 - h} width="54" height={h} fill="#BFDBFE" stroke="#2563EB" opacity="0.65" />
        })}
        {[0, 100, 200, 300, 400, 500].map((v) => {
          const y = 238 - (v / 500) * 204
          return (
            <g key={v}>
              <line x1="76" y1={y} x2="676" y2={y} stroke="#9CA3AF" strokeWidth="0.9" />
              <text x="68" y={y + 3} textAnchor="end" fontSize="9.5" fill="#111827">{v}</text>
              <text x="684" y={y + 3} fontSize="9.5" fill="#1D4ED8">${Math.round((v / 500) * 40)}</text>
            </g>
          )
        })}
        {lines.map((l) => (
          <polyline key={l.name} points={l.pts} fill="none" stroke={l.color} strokeWidth="2.8" />
        ))}
        <text x="20" y="130" textAnchor="middle" fontSize="9.5" fill="#111827" transform="rotate(-90 20 130)">Emissions (g CO2e/kWh)</text>
        <text x="748" y="130" textAnchor="middle" fontSize="9.5" fill="#1D4ED8" transform="rotate(90 748 130)">Cost ($/MWh)</text>

        {/* Crammed legend */}
        <rect x="76" y="250" width="600" height="32" fill="#FFFFFF" stroke="#4B5563" />
        {lines.map((l, idx) => (
          <g key={l.name}>
            <line x1={88 + idx * 96} y1="266" x2={108 + idx * 96} y2="266" stroke={l.color} strokeWidth="3" />
            <text x={114 + idx * 96} y="270" fontSize="9.5" fill="#111827">{l.name}</text>
          </g>
        ))}
        <text x="376" y="300" textAnchor="middle" fontSize="9.5" fill="#991B1B" fontWeight="600">
          Dual y-axis bars + 6 rainbow lines make comparing cost and emissions nearly impossible
        </text>
      </svg>
    )
  }

  // AFTER: Clean 2x2 Tufte Small Multiples with identical 0-500 y-axis, peer ghosts, and aligned marginal-cost strip
  const panels = [
    {
      id: 'caiso',
      name: 'CAISO (California)',
      tag: 'PRIORITY',
      v2025: 240,
      v2035: 91,
      cut: '-62%',
      cost: 11,
      costNote: 'Lowest cost',
      focal: true,
      x: 18,
      y: 30,
    },
    {
      id: 'ercot',
      name: 'ERCOT (Texas)',
      tag: null,
      v2025: 365,
      v2035: 215,
      cut: '-41%',
      cost: 18,
      costNote: 'Peer grid',
      focal: false,
      x: 410,
      y: 30,
    },
    {
      id: 'miso',
      name: 'Midwest MISO',
      tag: null,
      v2025: 435,
      v2035: 295,
      cut: '-32%',
      cost: 24,
      costNote: 'Peer grid',
      focal: false,
      x: 18,
      y: 176,
    },
    {
      id: 'nordics',
      name: 'Nordics (Hydro/Wind)',
      tag: null,
      v2025: 58,
      v2035: 34,
      cut: '-41%',
      cost: 29,
      costNote: 'Low base',
      focal: false,
      x: 410,
      y: 176,
    },
  ]

  const mapY = (val) => 106 - (val / 500) * 68

  return (
    <svg viewBox="0 0 800 315" width="100%" style={{ display: 'block', maxHeight: '100%' }} role="img" aria-label="Redesigned 2x2 small multiples chart showing CAISO cutting emissions 62 percent at 11 dollars per MWh">
      <text x="18" y="18" fontSize="11.2" fontWeight="600" fill={OI.slateDark}>
        Identical Y-scale across all 4 panels: 0 to 500 g CO2e/kWh (2025 → 2035) · Light gray lines = peer grids
      </text>

      {panels.map((p) => {
        const y1 = mapY(p.v2025)
        const y2 = mapY(p.v2035)
        const costWidth = (p.cost / 32) * 116
        return (
          <g key={p.id} transform={`translate(${p.x}, ${p.y})`}>
            <rect
              x="0"
              y="0"
              width="372"
              height="134"
              rx="10"
              fill={p.focal ? '#ECFDF5' : '#FFFFFF'}
              stroke={p.focal ? OI.teal : '#CBD5E1'}
              strokeWidth={p.focal ? 2.2 : 1.1}
            />
            {/* Panel header */}
            <text x="14" y="21" fontSize="13" fontWeight="700" fill={p.focal ? TEXT_TEAL : OI.ink}>
              {p.name}
            </text>
            {p.tag && (
              <g>
                <rect x="284" y="7" width="76" height="20" rx="10" fill={TEXT_TEAL} />
                <text x="322" y="21" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">{p.tag}</text>
              </g>
            )}

            {/* Identical Y-axis ticks (0, 250, 500) */}
            {[0, 250, 500].map((tick) => {
              const ty = mapY(tick)
              return (
                <g key={tick}>
                  <line x1="46" y1={ty} x2="210" y2={ty} stroke={p.focal ? '#C9EBDD' : '#EEF2F6'} strokeWidth="1" />
                  <text x="40" y={ty + 3.5} textAnchor="end" fontSize="9.8" fill={OI.slate}>{tick}</text>
                </g>
              )
            })}

            {/* Faint peer ghost trajectories */}
            {panels.filter((other) => other.id !== p.id).map((other) => (
              <line
                key={other.id}
                x1="64"
                y1={mapY(other.v2025)}
                x2="192"
                y2={mapY(other.v2035)}
                stroke={p.focal ? '#B8DFCF' : '#E2E8F0'}
                strokeWidth="1.5"
              />
            ))}

            {/* Active regional slope */}
            <line
              x1="64"
              y1={y1}
              x2="192"
              y2={y2}
              stroke={p.focal ? OI.teal : OI.slate}
              strokeWidth={p.focal ? 3.8 : 2.6}
              strokeDasharray={p.focal ? undefined : '6 4'}
            />
            <circle cx="64" cy={y1} r={p.focal ? 4.8 : 3.8} fill={p.focal ? OI.teal : OI.slate} />
            <circle cx="192" cy={y2} r={p.focal ? 5.2 : 3.8} fill={p.focal ? OI.teal : OI.slate} />

            {/* Endpoint values */}
            <text x="64" y={Math.max(36, y1 - 8)} textAnchor="middle" fontSize="11" fontWeight="700" fill={p.focal ? TEXT_TEAL : OI.slateDark}>
              {p.v2025}
            </text>
            <text x="192" y={Math.max(36, y2 - 8)} textAnchor="middle" fontSize="11" fontWeight="700" fill={p.focal ? TEXT_TEAL : OI.slateDark}>
              {p.v2035}
            </text>

            {/* Year labels */}
            <text x="64" y="122" textAnchor="middle" fontSize="10.2" fill={OI.slate}>2025</text>
            <text x="192" y="122" textAnchor="middle" fontSize="10.2" fill={OI.slate}>2035</text>

            {/* Right metric summary + aligned marginal cost bar */}
            <line x1="224" y1="34" x2="224" y2="120" stroke={p.focal ? '#B5DEC9' : '#E2E8F0'} strokeWidth="1" />
            <text x="236" y="54" fontSize="18" fontWeight="700" fill={p.focal ? TEXT_TEAL : OI.slateDark}>
              {p.cut}
            </text>
            <text x="296" y="54" fontSize="10.5" fill={OI.slate}>{p.costNote}</text>

            <text x="236" y="78" fontSize="10" fontWeight="700" fill={OI.slate}>Storage Cost ($/MWh)</text>
            <rect x="236" y="86" width="116" height="14" rx="4" fill={p.focal ? '#D1FAE5' : '#F1F5F9'} />
            <rect x="236" y="86" width={costWidth} height="14" rx="4" fill={p.focal ? OI.teal : OI.slateMuted} />
            <text x="236" y="116" fontSize="12" fontWeight="700" fill={p.focal ? TEXT_TEAL : OI.slateDark}>
              +${p.cost}/MWh
            </text>
          </g>
        )
      })}

      <HotspotRing active={activeHotspot === 'multiples'} x={12} y={24} width={776} height={288} />
      <HotspotRing active={activeHotspot === 'ghosts'} x={450} y={62} width={174} height={84} />
      <HotspotRing active={activeHotspot === 'spotlight'} x={14} y={26} width={380} height={142} />
      <HotspotRing active={activeHotspot === 'no-dual-axis'} x={246} y={92} width={138} height={68} />
    </svg>
  )
}

function renderComparisonSvg(slideId, { mode, polarity, activeHotspot }) {
  switch (slideId) {
    case 'crispr-ae':
      return <CrisprSlideSvg mode={mode} activeHotspot={activeHotspot} />
    case 'typography-contrast':
      return <TypographyContrastSlideSvg mode={mode} polarity={polarity} activeHotspot={activeHotspot} />
    case 'kaplan-meier':
      return <KaplanMeierSlideSvg mode={mode} activeHotspot={activeHotspot} />
    case 'tail-latency':
      return <TailLatencySlideSvg mode={mode} activeHotspot={activeHotspot} />
    case 'volcano-plot':
      return <VolcanoPlotSlideSvg mode={mode} activeHotspot={activeHotspot} />
    case 'grid-multiples':
      return <GridMultiplesSlideSvg mode={mode} activeHotspot={activeHotspot} />
    default:
      return <CrisprSlideSvg mode={mode} activeHotspot={activeHotspot} />
  }
}

export function SlideComparisonDeck({ slideIds = ['crispr-ae'], defaultSlideId }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'
  const rawUid = useId()
  const filterId = `pr2-deut-${rawUid.replace(/[^a-zA-Z0-9_-]/g, '')}`

  const normalizedIds = useMemo(() => {
    const valid = (Array.isArray(slideIds) ? slideIds : [slideIds]).filter(
      (id) => Boolean(VISUAL_SLIDE_CATALOG[id]),
    )
    return valid.length > 0 ? valid : ['crispr-ae']
  }, [slideIds])

  const initialId =
    defaultSlideId && normalizedIds.includes(defaultSlideId)
      ? defaultSlideId
      : normalizedIds[0]

  const [activeSlideId, setActiveSlideId] = useState(initialId)
  const [mode, setMode] = useState('after')
  const [simulateCvd, setSimulateCvd] = useState(false)
  const [polarity, setPolarity] = useState('light')
  const [activeHotspotId, setActiveHotspotId] = useState(
    () => VISUAL_SLIDE_CATALOG[initialId]?.hotspots?.[0]?.id || null,
  )
  const { speakingKey, speak, stop } = useSpokenWalkthrough()

  useEffect(() => {
    if (!normalizedIds.includes(activeSlideId)) {
      const nextId =
        defaultSlideId && normalizedIds.includes(defaultSlideId)
          ? defaultSlideId
          : normalizedIds[0]
      setActiveSlideId(nextId)
      setActiveHotspotId(VISUAL_SLIDE_CATALOG[nextId]?.hotspots?.[0]?.id || null)
      stop()
    }
  }, [normalizedIds, activeSlideId, defaultSlideId, stop])

  const slide = VISUAL_SLIDE_CATALOG[activeSlideId] || VISUAL_SLIDE_CATALOG['crispr-ae']
  const hotspots = slide.hotspots || []
  const currentHotspot = hotspots.find((h) => h.id === activeHotspotId) || hotspots[0] || null
  const isDarkCanvas = mode === 'after' && slide.supportsPolarityToggle && polarity === 'dark'

  const handleSelectSlide = (id) => {
    stop()
    setActiveSlideId(id)
    setActiveHotspotId(VISUAL_SLIDE_CATALOG[id]?.hotspots?.[0]?.id || null)
  }

  const canvasClass = [
    'pr2-slide-canvas',
    mode === 'before' ? 'is-cluttered' : '',
    isDarkCanvas ? 'is-dark' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section className="pr2-panel pr2-stack" style={{ gap: '0.95rem' }} aria-label={isJa ? '16:9 スライド比較スタジオ' : '16:9 Interactive Slide Comparison Studio'}>
      <DeuteranopiaFilterDefs filterId={filterId} />

      {/* Slide selector pills when multiple slides are passed */}
      {normalizedIds.length > 1 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }} role="tablist" aria-label={isJa ? 'スライド選択' : 'Choose slide blueprint'}>
          {normalizedIds.map((id) => {
            const meta = VISUAL_SLIDE_CATALOG[id]
            const active = id === activeSlideId
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`pr2-pill ${active ? 'is-active' : ''}`}
                onClick={() => handleSelectSlide(id)}
              >
                {isJa ? meta.jaShortLabel : meta.shortLabel}
              </button>
            )
          })}
        </div>
      )}

      {/* Single compact top toggle bar */}
      <div className="pr2-stage-toolbar">
        <div className="pr2-meta-inline">
          <strong style={{ color: 'var(--p-heading)', fontSize: '0.88rem' }}>
            {isJa ? slide.jaField : slide.field}
          </strong>
          {simulateCvd && (
            <span className="pr2-tag">
              {isJa ? '2型色覚シミュレーション中' : 'Deuteranopia Active'}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
          <div className="pr2-segmented" role="group" aria-label={isJa ? '改善前と改善後の切替' : 'Toggle Before vs After'}>
            <button
              type="button"
              className={mode === 'before' ? 'is-active' : ''}
              onClick={() => setMode('before')}
            >
              {isJa ? 'Before (改善前)' : 'Before'}
            </button>
            <button
              type="button"
              className={mode === 'after' ? 'is-active' : ''}
              onClick={() => setMode('after')}
            >
              {isJa ? 'After (改善後)' : 'After'}
            </button>
          </div>

          {slide.supportsPolarityToggle && mode === 'after' && (
            <button
              type="button"
              className={`pr2-btn pr2-btn-sm ${polarity === 'dark' ? 'pr2-btn-primary' : ''}`}
              onClick={() => setPolarity((p) => (p === 'light' ? 'dark' : 'light'))}
              aria-pressed={polarity === 'dark'}
            >
              {isJa ? 'Dark Room (暗室)' : 'Dark Room'}
            </button>
          )}

          {slide.supportsColorblindToggle && (
            <button
              type="button"
              className={`pr2-btn pr2-btn-sm ${simulateCvd ? 'pr2-btn-primary' : ''}`}
              onClick={() => setSimulateCvd((v) => !v)}
              aria-pressed={simulateCvd}
            >
              {isJa ? 'Deuteranopia (色覚検証)' : 'Deuteranopia'}
            </button>
          )}
        </div>
      </div>

      {/* Crisp Matte 16:9 Projector Stage */}
      <div className="pr2-projector-stage">
        <div
          className={canvasClass}
          style={simulateCvd ? { filter: `url(#${filterId})` } : undefined}
        >
          <div>
            <p className="pr2-slide-tag">
              {mode === 'before'
                ? isJa ? slide.jaBeforeTag : slide.beforeTag
                : isJa ? slide.jaAfterTag : slide.afterTag}
            </p>
            <h3
              className="pr2-slide-headline"
              style={
                mode === 'after' && (activeHotspotId === 'assertion' || activeHotspotId === 'magnitude')
                  ? {
                      outline: `2px dashed ${isDarkCanvas ? OI.sky : OI.blue}`,
                      outlineOffset: '4px',
                      borderRadius: '4px',
                    }
                  : undefined
              }
            >
              {mode === 'before' ? slide.beforeHeadline : slide.afterHeadline}
            </h3>
          </div>

          <div className="pr2-slide-body">
            {renderComparisonSvg(slide.id, {
              mode,
              polarity,
              activeHotspot: mode === 'after' ? activeHotspotId : null,
            })}
          </div>

          <div className="pr2-slide-foot">
            <span>{DATA_PROVENANCE_EN} · {slide.field}</span>
            <span>{mode === 'before' ? 'Common Anti-Pattern' : '16:9 Evidence-Based Slide'}</span>
          </div>
        </div>
      </div>

      {/* Clean 2-Column Inspector: Hotspots (Left) + 20-Sec Spoken Walkthrough (Right) */}
      <div className="pr2-slide-inspector">
        <div className="pr2-inspector-col">
          {mode === 'after' && hotspots.length > 0 ? (
            <>
              <span className="pr2-kicker" style={{ display: 'block', marginBottom: '0.2rem' }}>
                {isJa ? '設計ホットスポット (スライド上でハイライト)' : 'Design Hotspots'}
              </span>
              <div className="pr2-hotspot-list" role="group" aria-label={isJa ? '設計ホットスポット' : 'Design hotspots'}>
                {hotspots.map((h) => {
                  const isSelected = currentHotspot?.id === h.id
                  return (
                    <button
                      key={h.id}
                      type="button"
                      className={`pr2-hotspot-btn ${isSelected ? 'is-active' : ''}`}
                      onClick={() => setActiveHotspotId(h.id)}
                      aria-pressed={isSelected}
                    >
                      {isJa ? h.jaLabel : h.label}
                    </button>
                  )
                })}
              </div>
              {currentHotspot && (
                <div>
                  <strong style={{ display: 'block', fontSize: '0.9rem', color: 'var(--p-heading)', marginBottom: '0.25rem' }}>
                    {isJa ? currentHotspot.jaTitle : currentHotspot.title}
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.87rem', lineHeight: 1.58, color: 'var(--p-body)' }}>
                    {isJa ? currentHotspot.jaBody : currentHotspot.body}
                  </p>
                </div>
              )}
            </>
          ) : (
            <div>
              <span className="pr2-kicker" style={{ display: 'block', marginBottom: '0.25rem' }}>
                {isJa ? '改善前スライドの診断' : 'Why This Slide Overloads Listeners'}
              </span>
              <p style={{ margin: '0 0 0.65rem', fontSize: '0.88rem', lineHeight: 1.58, color: 'var(--p-body)' }}>
                {isJa
                  ? '曖昧なトピック見出し、視線往復を招く凡例、色覚多様性への未配慮がワーキングメモリを圧迫しています。「After」へ切り替えると4つの改善ポイントを個別に確認できます。'
                  : 'Vague topic headers, legend ping-pong, and uncalibrated color contrast compete directly with live speech. Switch to After to inspect each visual fix on the canvas.'}
              </p>
              <button type="button" className="pr2-btn pr2-btn-sm pr2-btn-soft" onClick={() => setMode('after')}>
                {isJa ? 'After スライドとホットスポットを見る →' : 'Inspect After Redesign →'}
              </button>
            </div>
          )}

          <details style={{ marginTop: '0.85rem', paddingTop: '0.75rem', borderTop: '1px solid var(--p-hairline)' }}>
            <summary style={{ cursor: 'pointer', fontSize: '0.82rem', fontWeight: 650, color: 'var(--p-brand)' }}>
              {isJa ? '科学的根拠と「あえて例外を選ぶ場面」' : 'Design rationale & when to break this rule'}
            </summary>
            <div style={{ marginTop: '0.55rem', display: 'grid', gap: '0.5rem', fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--p-ink-soft)' }}>
              <p style={{ margin: 0 }}>
                <strong style={{ color: 'var(--p-heading)' }}>{isJa ? '根拠: ' : 'Rationale: '}</strong>
                {isJa ? slide.jaRationale : slide.rationale}
              </p>
              <p style={{ margin: 0 }}>
                <strong style={{ color: 'var(--p-heading)' }}>{isJa ? '例外: ' : 'When to break: '}</strong>
                {isJa ? slide.jaWhenToBreak : slide.whenToBreak}
              </p>
            </div>
          </details>
        </div>

        <div className="pr2-inspector-col">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
            <span className="pr2-kicker" style={{ margin: 0 }}>
              {isJa ? '20秒 口頭ウォークスルー' : '20-Sec Spoken Walkthrough'}
            </span>
            <button
              type="button"
              className="pr2-btn pr2-btn-sm pr2-btn-primary"
              onClick={() => speak(slide.spokenWalkthrough, slide.id)}
            >
              {speakingKey === slide.id
                ? isJa ? '■ 停止' : '■ Stop'
                : isJa ? '▶ 英語音声を聴く' : '▶ Listen'}
            </button>
          </div>
          <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.64, color: 'var(--p-ink)' }}>
            "{slide.spokenWalkthrough}"
          </p>
          {isJa && (
            <p style={{ margin: '0.45rem 0 0', fontSize: '0.82rem', lineHeight: 1.55, color: 'var(--p-ink-soft)' }}>
              {slide.jaSpokenSummary}
            </p>
          )}
          <p style={{ margin: '0.65rem 0 0', fontSize: '0.76rem', color: 'var(--p-muted)' }}>
            {isJa ? slide.jaDataNote : slide.dataNote}
          </p>
        </div>
      </div>
    </section>
  )
}

// ============================================================================
// EXPORT 3: ProgressiveBuildCanvas (4-Stage Progressive Reveal 16:9 Simulator)
// ============================================================================

const PROGRESSIVE_SCENARIOS = {
  'battery-progressive': {
    id: 'battery-progressive',
    tabLabel: 'Battery Engineering: Thermal Runaway',
    jaTabLabel: '電池工学: 熱暴走メカニズム',
    field: 'Mechanical & Battery Engineering',
    jaField: '機械・バッテリー工学',
    headline: 'Ceramic-coated separators delay thermal runaway onset by 52 C and suppress peak cascade',
    jaHeadline: 'セラミック被覆セパレータは熱暴走の開始を 52 度遅らせ、ピーク暴走を抑制する',
    dataNote: 'Illustrative synthetic teaching data: NMC-811 pouch cell Accelerating Rate Calorimetry (ARC) abuse test.',
    jaDataNote: '教育用の模擬データ: NMC-811 パウチセルの断熱熱量測定 (ARC) 安全性試験モデル。',
    steps: [
      {
        step: 1,
        label: '1. Axis & Stage 1',
        jaLabel: '1. 軸と第1段階',
        focus: 'Orient single temperature axis + Stage 1 (~90 C SEI breakdown)',
        jaFocus: '単一の温度縦軸と第1段階 (~90 C SEI被膜分解) を先に提示',
        narration:
          'First, orient yourself to a single vertical temperature axis up to 600 degrees Celsius, where self-heating begins near 90 degrees as the protective SEI film breaks down.',
        jaNarration:
          'まず縦軸 0〜600 度の単一温度スケールを確認します。最初の引き金は 90 度付近で起きる SEI 保護被膜の分解です。',
      },
      {
        step: 2,
        label: '2. Domino Chain',
        jaLabel: '2. 3段階連鎖',
        focus: 'Reveal Stage 2 (~135 C separator melt) → Stage 3 (>185 C cathode O2)',
        jaFocus: '第2段階 (135度セパレータ溶融) から第3段階 (185度超の酸素放出) を連鎖表示',
        narration:
          'Once heat reaches 135 degrees, the polymer separator melts into an internal short circuit, triggering exothermic cathode oxygen release past 185 degrees.',
        jaNarration:
          '温度が 135 度に達するとポリマーセパレータが溶けて内部短絡を起こし、185 度超で正極からの酸素放出と急激な発熱連鎖に入ります。',
      },
      {
        step: 3,
        label: '3. Baseline Spike',
        jaLabel: '3. 従来品暴走',
        focus: 'Plot uncoated baseline cell cascading vertically to 540 C',
        jaFocus: '未処理ベースラインセルが 540 度へ急騰する朱色曲線を表示',
        narration:
          'In solid vermilion, the standard uncoated cell melts its separator at 135 degrees and rockets vertically to 540 degrees in under two minutes.',
        jaNarration:
          '実線朱色の従来セパレータでは、135 度で溶融した直後にわずか2分未満で 540 度まで垂直に暴走します。',
      },
      {
        step: 4,
        label: '4. Ceramic Margin',
        jaLabel: '4. 52度マージン',
        focus: 'Dim baseline slightly & reveal ceramic-coated cell buying +52 C safety margin',
        jaFocus: '従来線を少し抑え、青破線のセラミック被覆セルによる +52 度の安全余裕を強調',
        narration:
          'Adding a ceramic-coated separator in dashed blue holds structural integrity past the short-circuit window, buying 52 degrees of extra thermal margin and preventing full cascade.',
        jaNarration:
          '破線ブルーのセラミック被覆層を加えると短絡ウィンドウを耐え抜き、52 度の安全マージンを確保して致命的暴走を防ぎます。',
      },
    ],
  },

  'attention-progressive': {
    id: 'attention-progressive',
    tabLabel: 'AI / CS: Transformer Attention',
    jaTabLabel: 'AI / CS: Transformer アテンション',
    field: 'Computer Science (Machine Learning)',
    jaField: 'コンピュータサイエンス (機械学習)',
    headline: "Attention lets 'it' pull context mainly from 'violin' via scored similarity weights",
    jaHeadline: 'アテンションは類似度スコア重みを通じて代名詞「it」に「violin」の文脈を取り込む',
    dataNote: 'Illustrative synthetic teaching data: Single-head scaled dot-product attention resolving a Winograd pronoun.',
    jaDataNote: '教育用の模擬データ: Winograd 代名詞曖昧性を解く単一ヘッド・スケール化内積アテンション。',
    steps: [
      {
        step: 1,
        label: '1. Queries & Keys',
        jaLabel: '1. Query と Key',
        focus: "Anchor concrete sentence: 'it' (Query) inspects candidate words (Keys)",
        jaFocus: '具体文の代名詞「it」(Query) が候補語 (Keys) を参照する構図を提示',
        narration:
          "Before touching matrix math, start with the ambiguous word 'it' as our Query vector in blue, which asks every earlier word's Key vector how relevant it is.",
        jaNarration:
          '行列式に入る前に具体文を見ます。青い Query「it」が、文中の各単語が持つ Key に「自分とどれくらい関係があるか」を問いかけます。',
      },
      {
        step: 2,
        label: '2. Similarity Scores',
        jaLabel: '2. 類似度スコア',
        focus: 'Compute Q * K^T / sqrt(d_k) raw alignment scores',
        jaFocus: 'Q * K^T / sqrt(d_k) により各単語との類似度スコアを算出',
        narration:
          "Taking the scaled dot product between Query and each Key scores 'violin' highest at 4.1, clearly ahead of 'suitcase' at 2.5 and 'big' at 2.3.",
        jaNarration:
          'Query と各 Key のスケール化内積を取ると、「violin」が 4.1 で最高スコアとなり、「suitcase」(2.5) や「big」(2.3) を上回ります。',
      },
      {
        step: 3,
        label: '3. Softmax Weights',
        jaLabel: '3. Softmax 重み',
        focus: 'Normalize raw scores into weights summing to 100%',
        jaFocus: 'スコアを合計 100% の注目重み (violin 68%) へ正規化',
        narration:
          "Passing those raw scores through softmax turns them into clean weights summing to 100 percent, focusing 68 percent of attention onto 'violin'.",
        jaNarration:
          'スコアに Softmax を通すと合計 100% の重みに変換され、注意の 68% が「violin」へ集中します。',
      },
      {
        step: 4,
        label: '4. Weighted Value Sum',
        jaLabel: '4. Value 加重和',
        focus: "Multiply weights by Values (V) to update 'it' with 'violin' context",
        jaFocus: '各単語の Value ベクトルに重みを掛けて「it」の表現を更新',
        narration:
          "Finally, multiplying those weights by each word's Value vector in teal blends 68 percent of 'violin' directly into the updated contextual meaning of 'it'.",
        jaNarration:
          '最後に青緑の Value ベクトルへ重みを掛けて足し合わせることで、「it」の内部表現に 68% の「violin」情報が融合されます。',
      },
    ],
  },
}

function BatteryProgressiveSvg({ step, dumpAll }) {
  if (dumpAll) {
    return (
      <svg viewBox="0 0 800 315" width="100%" style={{ display: 'block', maxHeight: '100%' }} role="img" aria-label="Overloaded battery thermal runaway slide dumping triple y-axes, equations, and dense labels all at once">
        {/* Dense reaction dump on top */}
        <rect x="10" y="6" width="780" height="70" fill="#FEF2F2" stroke="#DC2626" />
        <text x="20" y="23" fontSize="9.5" fontWeight="700" fill="#991B1B">DUMPED ALL AT ONCE: 3 CHEMICAL PATHWAYS + 3 COMPETING Y-AXES + 10 CALLOUTS</text>
        <text x="20" y="38" fontSize="8.8" fill="#1F2937">1) (CH2OCO2Li)2 → Li2CO3 + C2H4 + CO2 + 0.5 O2 (~90 C)  |  2) PE/PP separator collapse (~135 C) → internal short</text>
        <text x="20" y="52" fontSize="8.8" fill="#1F2937">3) Li1-xNi0.8Mn0.1Co0.1O2 → spinel + O2 (&gt;185 C)  |  4) EC/DMC combustion + HF venting (dT/dt &gt; 100 C/s)</text>
        <text x="20" y="66" fontSize="8.8" fill="#991B1B">Listener tries to read equations, decode 3 y-axes, and listen simultaneously → working memory overload</text>

        {/* Triple-y-axis raw lab logger chaos */}
        <rect x="74" y="88" width="584" height="196" fill="#F9FAFB" stroke="#111827" strokeWidth="1.4" />
        {[0, 150, 300, 450, 600].map((v) => {
          const y = 284 - (v / 600) * 184
          return (
            <g key={v}>
              <line x1="74" y1={y} x2="658" y2={y} stroke="#9CA3AF" strokeWidth="0.9" />
              <text x="66" y={y + 3} textAnchor="end" fontSize="9" fill="#DC2626">{v}C</text>
              <text x="666" y={y + 3} fontSize="9" fill="#16A34A">{(4.2 - (v / 600) * 4.2).toFixed(1)}V</text>
              <text x="712" y={y + 3} fontSize="9" fill="#0284C7">{Math.round(v * 2.5)}kPa</text>
            </g>
          )
        })}
        {/* Cluttered crossing lines */}
        <polyline points="74,270 180,256 290,238 340,122 385,104 640,156" fill="none" stroke="#DC2626" strokeWidth="2.5" />
        <polyline points="74,108 260,112 315,274 640,280" fill="none" stroke="#16A34A" strokeWidth="2.2" />
        <polyline points="74,278 240,266 340,150 430,118 640,188" fill="none" stroke="#06B6D4" strokeWidth="2.2" />
        <polyline points="74,268 250,248 420,224 520,228 640,240" fill="none" stroke="#CBD5E1" strokeWidth="2.6" />
        <text x="366" y="303" textAnchor="middle" fontSize="9.5" fill="#991B1B" fontWeight="700">
          3 competing y-axes (C, V, kPa) + washed-out trace + zero narrative pacing
        </text>
      </svg>
    )
  }

  const tx = (min) => 86 + (min / 30) * 518
  const ty = (temp) => 274 - (temp / 600) * 154

  const uncoatedPts = [
    [0, 25], [4, 58], [8, 92], [12, 135], [13.0, 290], [13.9, 540], [16, 480], [21, 360], [28, 260],
  ].map(([m, t]) => `${tx(m).toFixed(1)},${ty(t).toFixed(1)}`).join(' ')

  const ceramicPts = [
    [0, 25], [4, 55], [8, 88], [12, 122], [15.5, 152], [18.5, 187], [22, 178], [28, 150],
  ].map(([m, t]) => `${tx(m).toFixed(1)},${ty(t).toFixed(1)}`).join(' ')

  return (
    <svg viewBox="0 0 800 315" width="100%" style={{ display: 'block', maxHeight: '100%' }} role="img" aria-label={`Progressive battery thermal runaway slide at step ${step} of 4`}>
      {/* Top 3-Stage Causal Domino Strip */}
      {/* Stage 1 (visible Step >= 1) */}
      <g opacity={step === 1 ? 1 : 0.62}>
        <rect x="20" y="10" width="228" height="66" rx="8" fill={step === 1 ? '#EDF5FC' : '#F8FAFC'} stroke={step === 1 ? OI.blue : '#CBD5E1'} strokeWidth={step === 1 ? 2 : 1.1} />
        <text x="34" y="31" fontSize="10.5" fontWeight="700" fill={OI.blue}>STAGE 1 · ~90 C</text>
        <text x="34" y="50" fontSize="12.5" fontWeight="700" fill={OI.ink}>SEI Film Decomposition</text>
        <text x="34" y="66" fontSize="10.2" fill={OI.slate}>Self-heating onset</text>
      </g>

      {/* Stage 2 & Stage 3 (visible Step >= 2) */}
      {step >= 2 && (
        <g>
          <line x1="252" y1="43" x2="274" y2="43" stroke={OI.slateDark} strokeWidth="2" />
          <polygon points="278,43 270,38 270,48" fill={OI.slateDark} />

          <g opacity={step === 2 || step === 3 ? 1 : 0.68}>
            <rect x="282" y="10" width="234" height="66" rx="8" fill={step === 2 ? '#FFF7ED' : '#F8FAFC'} stroke={step === 2 || step === 3 ? OI.vermilion : '#CBD5E1'} strokeWidth={step === 2 ? 2 : 1.2} />
            <text x="296" y="31" fontSize="10.5" fontWeight="700" fill={TEXT_VERMILION}>STAGE 2 · ~135 C</text>
            <text x="296" y="50" fontSize="12.5" fontWeight="700" fill={OI.ink}>Separator Melt &amp; Short</text>
            <text x="296" y="66" fontSize="10.2" fill={OI.slate}>Polymer barrier collapses</text>
          </g>

          <line x1="520" y1="43" x2="542" y2="43" stroke={OI.slateDark} strokeWidth="2" />
          <polygon points="546,43 538,38 538,48" fill={OI.slateDark} />

          <g opacity={step === 2 ? 1 : 0.68}>
            <rect x="550" y="10" width="232" height="66" rx="8" fill={step === 2 ? '#FFF7ED' : '#F8FAFC'} stroke={step === 2 ? OI.vermilion : '#CBD5E1'} strokeWidth={step === 2 ? 2 : 1.2} />
            <text x="564" y="31" fontSize="10.5" fontWeight="700" fill={TEXT_VERMILION}>STAGE 3 · &gt;185 C</text>
            <text x="564" y="50" fontSize="12.5" fontWeight="700" fill={OI.ink}>Cathode O2 Release</text>
            <text x="564" y="66" fontSize="10.2" fill={OI.slate}>Exothermic cascade</text>
          </g>
        </g>
      )}

      {/* Single-Y-Axis Temperature Chart (visible from Step 1) */}
      {/* Thermal Runaway Threshold Shaded Zone (>150 C) */}
      <rect x="86" y={ty(600)} width="518" height={ty(150) - ty(600)} fill="rgba(213, 94, 0, 0.05)" />
      <line x1="86" y1={ty(150)} x2="604" y2={ty(150)} stroke="#D97706" strokeWidth="1.2" strokeDasharray="5 4" />
      <text x="598" y={ty(150) - 6} textAnchor="end" fontSize="10.5" fontWeight="700" fill="#92400E">
        Thermal Runaway Risk Zone (&gt;150 C)
      </text>

      {[0, 150, 300, 450, 600].map((v) => {
        const y = ty(v)
        return (
          <g key={v}>
            <line x1="86" y1={y} x2="604" y2={y} stroke={v === 0 ? '#475569' : '#EEF2F6'} strokeWidth={v === 0 ? 1.4 : 1} />
            <text x="76" y={y + 4} textAnchor="end" fontSize="11" fill={OI.slateDark}>{v} C</text>
          </g>
        )
      })}
      <line x1="86" y1={ty(600)} x2="86" y2="274" stroke="#475569" strokeWidth="1.4" />
      <text x="22" y="196" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={OI.slateDark} transform="rotate(-90 22 196)">
        Cell Temp (C)
      </text>

      {[0, 5, 10, 15, 20, 25, 30].map((m) => (
        <g key={m}>
          <line x1={tx(m)} y1="274" x2={tx(m)} y2="279" stroke="#475569" strokeWidth="1.1" />
          <text x={tx(m)} y="294" textAnchor="middle" fontSize="11" fill={OI.slateDark}>{m} min</text>
        </g>
      ))}
      <text x="345" y="309" textAnchor="middle" fontSize="11" fontWeight="600" fill={OI.slate}>
        Elapsed Test Time (Single-Axis Temperature Trace)
      </text>

      {/* Step 1 cue inside empty plot */}
      {step === 1 && (
        <g>
          <line x1="86" y1={ty(90)} x2="604" y2={ty(90)} stroke={OI.blue} strokeWidth="1.2" strokeDasharray="4 4" />
          <text x="98" y={ty(90) - 5} fontSize="11" fontWeight="700" fill={OI.blue}>
            90 C: SEI onset marker (orient axes before plotting curves)
          </text>
        </g>
      )}

      {/* Step 3+: Uncoated Baseline Runaway Curve */}
      {step >= 3 && (
        <g opacity={step === 4 ? 0.52 : 1}>
          {/* Vertical link cleanly anchored inside Stage 2 card (x = tx(12) = 293.2 >= 286) down to 135 C onset */}
          <line x1={tx(12)} y1="76" x2={tx(12)} y2={ty(135)} stroke={OI.vermilion} strokeWidth="1.4" strokeDasharray="3 3" />
          <polyline points={uncoatedPts} fill="none" stroke={OI.vermilion} strokeWidth="3.6" />
          <circle cx={tx(12)} cy={ty(135)} r="4.5" fill={OI.vermilion} />
          <circle cx={tx(13.9)} cy={ty(540)} r="5.5" fill={OI.vermilion} stroke="#FFFFFF" strokeWidth="1.8" />
          <rect x="616" y="108" width="172" height="58" rx="8" fill="#FFF7ED" stroke={OI.vermilion} strokeWidth="1.4" />
          <text x="628" y="128" fontSize="12.5" fontWeight="700" fill={TEXT_VERMILION}>Uncoated Baseline</text>
          <text x="628" y="146" fontSize="11.5" fontWeight="700" fill={OI.ink}>540 C peak cascade</text>
          <text x="628" y="160" fontSize="10.2" fill={TEXT_VERMILION}>Melts at 135 C (solid line)</text>
        </g>
      )}

      {/* Step 4: Ceramic-Coated Separator Trace + 52 C Margin Callout */}
      {step >= 4 && (
        <g>
          <polyline points={ceramicPts} fill="none" stroke={OI.blue} strokeWidth="3.8" strokeDasharray="8 4" />
          <circle cx={tx(18.5)} cy={ty(187)} r="5.5" fill={OI.blue} stroke="#FFFFFF" strokeWidth="1.8" />
          <rect x="616" y="182" width="172" height="74" rx="8" fill="#EDF5FC" stroke={OI.blue} strokeWidth="1.8" />
          <text x="628" y="203" fontSize="12.5" fontWeight="700" fill={OI.blue}>Ceramic-Coated</text>
          <text x="628" y="222" fontSize="13" fontWeight="700" fill={OI.ink}>+52 C safety margin</text>
          <text x="628" y="238" fontSize="10.5" fill={OI.slateDark}>Controlled vent at 187 C</text>
          <text x="628" y="250" fontSize="10" fill={OI.blue}>Dashed blue trace</text>
        </g>
      )}
    </svg>
  )
}

function AttentionProgressiveSvg({ step, dumpAll }) {
  if (dumpAll) {
    return (
      <svg viewBox="0 0 800 315" width="100%" style={{ display: 'block', maxHeight: '100%' }} role="img" aria-label="Overloaded Transformer attention slide dumping bare matrix formula and 14-box architecture wiring all at once">
        {/* Raw unannotated equation dump */}
        <rect x="14" y="12" width="386" height="288" rx="6" fill="#FEF2F2" stroke="#DC2626" />
        <text x="26" y="34" fontSize="11" fontWeight="700" fill="#991B1B">UNANNOTATED MATRIX WALL (ZERO EXAMPLE)</text>
        <text x="26" y="66" fontSize="13" fontFamily="serif" fill="#111827">Attention(Q, K, V) = softmax(Q K^T / sqrt(d_k)) V</text>
        <text x="26" y="96" fontSize="11.5" fontFamily="serif" fill="#1F2937">MultiHead(Q,K,V) = Concat(head_1,...,head_h) W^O</text>
        <text x="26" y="122" fontSize="11.5" fontFamily="serif" fill="#1F2937">head_i = Attention(Q W_i^Q, K W_i^K, V W_i^V)</text>
        <text x="26" y="150" fontSize="10" fill="#4B5563">Where W_i^Q in R^(d_model x d_k), W_i^K in R^(d_model x d_k),</text>
        <text x="26" y="166" fontSize="10" fill="#4B5563">W_i^V in R^(d_model x d_v), W^O in R^(h*d_v x d_model),</text>
        <text x="26" y="182" fontSize="10" fill="#4B5563">d_model = 512, h = 8, d_k = d_v = 64, P_drop = 0.1.</text>
        <text x="26" y="216" fontSize="10" fontWeight="700" fill="#991B1B">Split-attention failure: listeners must decode</text>
        <text x="26" y="232" fontSize="10" fontWeight="700" fill="#991B1B">six subscripts and 14 boxes while speaker talks.</text>

        {/* Crowded 14-box transformer wiring spaghetti */}
        <rect x="414" y="12" width="372" height="288" rx="6" fill="#F9FAFB" stroke="#374151" />
        <text x="600" y="32" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#111827">FULL 12-HEAD ENCODER-DECODER DIAGRAM (ALL AT ONCE)</text>
        {[
          [432, 46, 'Positional Enc'], [556, 46, 'Input Embed'], [676, 46, 'Output Embed'],
          [432, 92, 'Linear Q'], [520, 92, 'Linear K'], [608, 92, 'Linear V'], [696, 92, 'Masked MHA'],
          [432, 138, 'MatMul'], [520, 138, 'Scale'], [608, 138, 'Mask'], [696, 138, 'SoftMax'],
          [432, 184, 'Add & Norm'], [556, 184, 'Feed Forward'], [676, 184, 'Add & Norm'],
          [490, 232, 'Concat h=12'], [620, 232, 'Linear W^O + Softmax'],
        ].map(([bx, by, lbl], idx) => (
          <g key={idx}>
            <rect x={bx} y={by} width="82" height="30" rx="3" fill={idx % 3 === 0 ? '#DBEAFE' : idx % 3 === 1 ? '#FEE2E2' : '#E2E8F0'} stroke="#374151" />
            <text x={bx + 41} y={by + 19} textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#111827">{lbl}</text>
          </g>
        ))}
        <text x="600" y="286" textAnchor="middle" fontSize="9.5" fill="#991B1B" fontWeight="700">
          Zero concrete linguistic intuition before 16 jargon boxes
        </text>
      </svg>
    )
  }

  const tokens = [
    { key: 'violin', text: 'violin', role: 'Key K1', score: '+4.1', pct: 68, x: 102, w: 84, focal: true },
    { key: 'suitcase', text: 'suitcase', role: 'Key K2', score: '+2.5', pct: 14, x: 326, w: 96, focal: false },
    { key: 'it', text: 'it', role: 'Query Q', score: null, pct: null, x: 500, w: 72, isQuery: true },
    { key: 'big', text: 'big', role: 'Key K3', score: '+2.3', pct: 11, x: 650, w: 76, focal: false },
  ]

  return (
    <svg viewBox="0 0 800 315" width="100%" style={{ display: 'block', maxHeight: '100%' }} role="img" aria-label={`Progressive Transformer attention slide at step ${step} of 4`}>
      {/* Concrete Sentence Anchor Strip (Always visible!) */}
      <rect x="16" y="10" width="768" height="58" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
      <text x="92" y="45" textAnchor="end" fontSize="13.5" fill={OI.slateDark}>The</text>
      <text x="256" y="45" textAnchor="middle" fontSize="13.5" fill={OI.slateDark}>didn't fit in the</text>
      <text x="461" y="45" textAnchor="middle" fontSize="13.5" fill={OI.slateDark}>because</text>
      <text x="611" y="45" textAnchor="middle" fontSize="13.5" fill={OI.slateDark}>was too</text>
      <text x="734" y="45" fontSize="13.5" fill={OI.slateDark}>.</text>

      {tokens.map((tok) => {
        const isQ = Boolean(tok.isQuery)
        const fill = isQ
          ? OI.blue
          : tok.focal && step >= 2
            ? '#EDF5FC'
            : '#FFFFFF'
        const stroke = isQ ? OI.blue : tok.focal && step >= 2 ? OI.blue : '#94A3B8'
        const textFill = isQ ? '#FFFFFF' : tok.focal && step >= 2 ? OI.blue : OI.ink
        return (
          <g key={tok.key}>
            <rect x={tok.x} y="18" width={tok.w} height="40" rx="8" fill={fill} stroke={stroke} strokeWidth={isQ || (tok.focal && step >= 2) ? 2 : 1.2} />
            <text x={tok.x + tok.w / 2} y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={textFill}>{tok.text}</text>
            <text x={tok.x + tok.w / 2} y="52" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={isQ ? '#F0F7FC' : OI.slate}>{tok.role}</text>
          </g>
        )
      })}

      {/* Step 1: Queries & Keys connection question */}
      {step === 1 && (
        <g>
          <path d="M 536 62 Q 340 120 144 62" fill="none" stroke={OI.blue} strokeWidth="2.2" strokeDasharray="6 4" />
          <path d="M 536 62 Q 455 104 374 62" fill="none" stroke={OI.slateMuted} strokeWidth="1.8" strokeDasharray="5 4" />
          <path d="M 536 62 Q 612 102 688 62" fill="none" stroke={OI.slateMuted} strokeWidth="1.8" strokeDasharray="5 4" />
          <rect x="116" y="128" width="568" height="114" rx="12" fill="#EDF5FC" stroke={OI.blue} strokeWidth="1.6" />
          <text x="400" y="158" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={OI.blue}>
            Step 1: Concrete Question Before Any Matrix Notation
          </text>
          <text x="400" y="184" textAnchor="middle" fontSize="13" fill={OI.ink}>
            Query (Q) = "it" asks every candidate Key (K): How strongly do you define me?
          </text>
          <text x="400" y="210" textAnchor="middle" fontSize="11.5" fill={OI.slateDark}>
            Candidates: K1 = "violin" · K2 = "suitcase" · K3 = "big" · (other tokens)
          </text>
        </g>
      )}

      {/* Step 2+: Annotated Equation Ribbon with Contrast Dimming */}
      {step >= 2 && (
        <g>
          <rect x="16" y="80" width="768" height="58" rx="10" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="34" y="114" fontSize="15.5" fontWeight="700" fill={OI.ink}>Attention =</text>

          {/* Softmax wrapper */}
          <g opacity={step === 3 ? 1 : 0.45}>
            <rect x="136" y="90" width="122" height="36" rx="6" fill={step === 3 ? '#EDF5FC' : '#F8FAFC'} stroke={step === 3 ? OI.blue : '#CBD5E1'} strokeWidth={step === 3 ? 1.8 : 1} />
            <text x="197" y="113" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={step === 3 ? OI.blue : OI.slateDark}>softmax (</text>
          </g>

          {/* Q * K^T / sqrt(d_k) */}
          <g opacity={step === 2 ? 1 : 0.48}>
            <rect x="268" y="90" width="212" height="36" rx="6" fill={step === 2 ? '#EDF5FC' : '#F8FAFC'} stroke={step === 2 ? OI.blue : '#CBD5E1'} strokeWidth={step === 2 ? 2 : 1} />
            <text x="374" y="113" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={step === 2 ? OI.blue : OI.slateDark}>Q · K^T / sqrt(d_k)</text>
          </g>

          <text x="492" y="114" fontSize="15" fontWeight="700" fill={OI.slate}>)</text>

          {/* * V */}
          <g opacity={step === 4 ? 1 : 0.35}>
            <rect x="514" y="90" width="110" height="36" rx="6" fill={step === 4 ? '#ECFDF5' : '#F8FAFC'} stroke={step === 4 ? OI.teal : '#CBD5E1'} strokeWidth={step === 4 ? 2 : 1} />
            <text x="569" y="113" textAnchor="middle" fontSize="15" fontWeight="700" fill={step === 4 ? TEXT_TEAL : OI.slateDark}>· V</text>
          </g>

          {/* Active step plain-English badge on right of equation */}
          <text x="642" y="106" fontSize="10.5" fontWeight="700" fill={step === 4 ? TEXT_TEAL : OI.blue}>
            {step === 2 ? 'ACTIVE: SIMILARITY' : step === 3 ? 'ACTIVE: WEIGHTS' : 'ACTIVE: VALUE BLEND'}
          </text>
          <text x="642" y="122" fontSize="10.5" fill={OI.slateDark}>
            {step === 2 ? 'Raw dot-product score' : step === 3 ? 'Normalized to 100%' : 'Weighted context sum'}
          </text>
        </g>
      )}

      {/* Step 2: Raw Similarity Scores */}
      {step === 2 && (
        <g>
          <text x="24" y="164" fontSize="12.5" fontWeight="700" fill={OI.ink}>
            Scaled Similarity Scores between Query "it" and Each Key (Q · K^T / sqrt(d_k)):
          </text>
          {[
            { word: 'violin', val: '+4.1', w: 340, focal: true },
            { word: 'suitcase', val: '+2.5', w: 208, focal: false },
            { word: 'big', val: '+2.3', w: 190, focal: false },
            { word: 'all other words', val: '+0.6', w: 56, focal: false },
          ].map((row, idx) => {
            const y = 180 + idx * 30
            return (
              <g key={row.word}>
                <text x="132" y={y + 16} textAnchor="end" fontSize="12.5" fontWeight={row.focal ? '700' : '500'} fill={row.focal ? OI.blue : OI.slateDark}>{row.word}</text>
                <rect x="146" y={y + 2} width={row.w} height="20" rx="5" fill={row.focal ? OI.blue : '#CBD5E1'} />
                <text x={156 + row.w} y={y + 16} fontSize="12.5" fontWeight="700" fill={row.focal ? OI.blue : OI.slateDark}>{row.val}</text>
              </g>
            )
          })}
        </g>
      )}

      {/* Step 3 & Step 4: Softmax Weights Bar Strip (Left) + Step 4 Value Blend Box (Right) */}
      {step >= 3 && (
        <g>
          <text x="24" y="164" fontSize="12.5" fontWeight="700" fill={OI.ink}>
            Softmax Attention Weights (Sum = 100%)
          </text>
          {[
            { word: 'violin', pct: 68, focal: true },
            { word: 'suitcase', pct: 14, focal: false },
            { word: 'big', pct: 11, focal: false },
            { word: 'others', pct: 7, focal: false },
          ].map((row, idx) => {
            const y = 180 + idx * 30
            const barW = (row.pct / 100) * 260
            return (
              <g key={row.word} opacity={step === 4 && !row.focal ? 0.65 : 1}>
                <text x="96" y={y + 16} textAnchor="end" fontSize="12.5" fontWeight={row.focal ? '700' : '500'} fill={row.focal ? OI.blue : OI.slateDark}>{row.word}</text>
                <rect x="108" y={y + 2} width="260" height="20" rx="5" fill="#F1F5F9" />
                <rect x="108" y={y + 2} width={barW} height="20" rx="5" fill={row.focal ? OI.blue : '#94A3B8'} />
                <text x={116 + barW} y={y + 16} fontSize="12.5" fontWeight="700" fill={row.focal ? OI.blue : OI.slateDark}>{row.pct}%</text>
              </g>
            )
          })}

          {step === 3 && (
            <g>
              <rect x="430" y="164" width="350" height="126" rx="10" fill="#EDF5FC" stroke={OI.blue} strokeWidth="1.5" />
              <text x="450" y="194" fontSize="13.5" fontWeight="700" fill={OI.blue}>Why Softmax Matters</text>
              <text x="450" y="218" fontSize="12" fill={OI.ink}>Exponentiating raw scores sharpens the winner:</text>
              <text x="450" y="238" fontSize="12" fontWeight="700" fill={OI.ink}>"violin" receives 68% of total weight,</text>
              <text x="450" y="258" fontSize="12" fill={OI.slateDark}>nearly 5x higher than "suitcase" (14%).</text>
            </g>
          )}

          {step === 4 && (
            <g>
              <line x1="386" y1="236" x2="418" y2="236" stroke={OI.teal} strokeWidth="2.6" />
              <polygon points="424,236 414,230 414,242" fill={OI.teal} />
              <rect x="430" y="154" width="352" height="148" rx="10" fill="#ECFDF5" stroke={OI.teal} strokeWidth="2" />
              <text x="448" y="177" fontSize="11.5" fontWeight="700" fill={TEXT_TEAL}>STEP 4 · WEIGHTED VALUE SUM (· V)</text>
              <text x="448" y="199" fontSize="12.5" fontWeight="700" fill={OI.ink}>
                Updated Vector("it") =
              </text>
              <text x="448" y="218" fontSize="12" fontWeight="700" fill={OI.blue}>
                0.68 · V(violin)
                <tspan fill={OI.slateDark} fontWeight="500"> + 0.14 · V(suitcase)</tspan>
              </text>
              <text x="448" y="236" fontSize="11.5" fill={OI.slateDark}>
                + 0.11 · V(big) + 0.07 · V(other tokens)
              </text>
              <rect x="448" y="248" width="316" height="42" rx="8" fill="#FFFFFF" stroke={OI.teal} strokeWidth="1.2" />
              <text x="606" y="267" textAnchor="middle" fontSize="12" fontWeight="700" fill={TEXT_TEAL}>
                Resolved Meaning: "it" → "the large violin"
              </text>
              <text x="606" y="282" textAnchor="middle" fontSize="10.2" fill={OI.slate}>
                Contextual embedding ready for downstream layers
              </text>
            </g>
          )}
        </g>
      )}
    </svg>
  )
}

export function ProgressiveBuildCanvas({ scenarioId = 'battery-progressive' }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const validInitial = PROGRESSIVE_SCENARIOS[scenarioId] ? scenarioId : 'battery-progressive'
  const [activeScenarioId, setActiveScenarioId] = useState(validInitial)
  const [step, setStep] = useState(1)
  const [dumpAll, setDumpAll] = useState(false)
  const { speakingKey, speak, stop } = useSpokenWalkthrough()

  useEffect(() => {
    if (PROGRESSIVE_SCENARIOS[scenarioId]) {
      setActiveScenarioId(scenarioId)
      setStep(1)
      setDumpAll(false)
      stop()
    }
  }, [scenarioId, stop])

  const scenario = PROGRESSIVE_SCENARIOS[activeScenarioId] || PROGRESSIVE_SCENARIOS['battery-progressive']
  const stepMeta = scenario.steps[step - 1] || scenario.steps[0]

  const switchScenario = (nextId) => {
    stop()
    setActiveScenarioId(nextId)
    setStep(1)
    setDumpAll(false)
  }

  const goStep = (nextStep) => {
    stop()
    setDumpAll(false)
    setStep(Math.max(1, Math.min(4, nextStep)))
  }

  return (
    <section className="pr2-panel pr2-stack" style={{ gap: '0.95rem' }} aria-label={isJa ? '4段階プログレッシブ・ビルド・シミュレータ' : '4-Stage Progressive Build 16:9 Simulator'}>
      {/* Single Compact Top Toolbar */}
      <div className="pr2-stage-toolbar">
        <div className="pr2-segmented" role="tablist" aria-label={isJa ? 'シナリオ選択' : 'Progressive scenario'}>
          {Object.values(PROGRESSIVE_SCENARIOS).map((sc) => (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={sc.id === activeScenarioId}
              className={sc.id === activeScenarioId ? 'is-active' : ''}
              onClick={() => switchScenario(sc.id)}
            >
              {isJa ? sc.jaTabLabel : sc.tabLabel}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
          <div className="pr2-segmented" role="group" aria-label={isJa ? 'ステップ選択' : 'Build steps'}>
            {scenario.steps.map((s) => {
              const active = !dumpAll && step === s.step
              return (
                <button
                  key={s.step}
                  type="button"
                  className={active ? 'is-active' : ''}
                  onClick={() => goStep(s.step)}
                  aria-pressed={active}
                >
                  {`Step ${s.step}`}
                </button>
              )
            })}
          </div>
          <button
            type="button"
            className="pr2-btn pr2-btn-sm"
            onClick={() => goStep(step - 1)}
            disabled={dumpAll || step <= 1}
            aria-label={isJa ? '前のステップ' : 'Previous step'}
          >
            ←
          </button>
          <button
            type="button"
            className="pr2-btn pr2-btn-sm"
            onClick={() => (step < 4 ? goStep(step + 1) : goStep(1))}
            disabled={dumpAll}
            aria-label={isJa ? '次のステップ' : 'Next step'}
          >
            →
          </button>
          <button
            type="button"
            className={`pr2-btn pr2-btn-sm ${dumpAll ? 'pr2-btn-primary' : ''}`}
            onClick={() => {
              stop()
              setDumpAll((v) => !v)
            }}
            aria-pressed={dumpAll}
          >
            {dumpAll
              ? isJa ? '段階表示へ戻す' : 'Progressive'
              : isJa ? '全要素一括表示' : 'Dump All'}
          </button>
        </div>
      </div>

      {/* Crisp Matte 16:9 Projector Stage */}
      <div className="pr2-projector-stage">
        <div className={`pr2-slide-canvas ${dumpAll ? 'is-cluttered' : ''}`}>
          <div>
            <p className="pr2-slide-tag">
              {dumpAll
                ? isJa ? '反面教師 · すべて同時に表示 (認知過負荷)' : 'ANTI-PATTERN · DUMPED ALL AT ONCE (COGNITIVE OVERLOAD)'
                : isJa
                  ? `プログレッシブ開示 · STEP ${step} / 4 · ${stepMeta.jaFocus}`
                  : `PROGRESSIVE REVEAL · STEP ${step} OF 4 · ${stepMeta.focus}`}
            </p>
            <h3 className="pr2-slide-headline">
              {dumpAll
                ? scenario.id === 'battery-progressive'
                  ? 'THERMAL RUNAWAY MECHANISM AND SENSOR LOGS'
                  : 'SCALED DOT-PRODUCT MULTI-HEAD ATTENTION'
                : scenario.headline}
            </h3>
          </div>

          <div className="pr2-slide-body">
            {scenario.id === 'battery-progressive' ? (
              <BatteryProgressiveSvg step={step} dumpAll={dumpAll} />
            ) : (
              <AttentionProgressiveSvg step={step} dumpAll={dumpAll} />
            )}
          </div>

          <div className="pr2-slide-foot">
            <span>{DATA_PROVENANCE_EN} · {scenario.field}</span>
            <span>{dumpAll ? 'High Extraneous Load' : `Build Stage ${step} / 4`}</span>
          </div>
        </div>
      </div>

      {/* 2-Column Inspector: Step Focus (Left) + Synced Spoken Walkthrough (Right) */}
      <div className="pr2-slide-inspector">
        <div className="pr2-inspector-col">
          <span className="pr2-kicker" style={{ display: 'block', marginBottom: '0.25rem' }}>
            {dumpAll
              ? isJa ? 'Mayer の分節化原則 (Segmenting Principle)' : "Mayer's Segmenting Principle"
              : isJa ? `Step ${step} の視覚フォーカス` : `Step ${step} Visual Focus`}
          </span>
          <strong style={{ display: 'block', fontSize: '0.92rem', color: 'var(--p-heading)', marginBottom: '0.25rem' }}>
            {dumpAll
              ? isJa ? '全要素の同時提示は視線探索を引き起こす' : 'Simultaneous Overload Triggers Visual Search'
              : isJa ? stepMeta.jaLabel : stepMeta.label}
          </strong>
          <p style={{ margin: 0, fontSize: '0.87rem', lineHeight: 1.58, color: 'var(--p-body)' }}>
            {dumpAll
              ? isJa
                ? '全ての式・軸・注釈が同時に現れると、聴衆は話し手の声を聞く代わりに画面の探索を始めます。「段階表示へ戻す」で1ステップずつの同期を確認してください。'
                : 'When every equation, axis, and label arrives at once, listeners stop listening and start scanning. Return to Progressive mode to step through one causal beat per click.'
              : isJa ? stepMeta.jaFocus : stepMeta.focus}
          </p>
        </div>

        <div className="pr2-inspector-col">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
            <span className="pr2-kicker" style={{ margin: 0 }}>
              {isJa ? `Step ${step} 口頭ナレーション` : `Step ${step} Spoken Narration`}
            </span>
            <button
              type="button"
              className="pr2-btn pr2-btn-sm pr2-btn-primary"
              onClick={() => speak(stepMeta.narration, `${scenario.id}-${step}`)}
              disabled={dumpAll}
            >
              {speakingKey === `${scenario.id}-${step}`
                ? isJa ? '■ 停止' : '■ Stop'
                : isJa ? '▶ 英語音声を聴く' : '▶ Listen'}
            </button>
          </div>
          <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.64, color: 'var(--p-ink)' }}>
            "{stepMeta.narration}"
          </p>
          {isJa && (
            <p style={{ margin: 0.4 + 'rem 0 0', fontSize: '0.82rem', color: 'var(--p-ink-soft)', lineHeight: 1.55 }}>
              {stepMeta.jaNarration}
            </p>
          )}
          <p style={{ margin: '0.6rem 0 0', fontSize: '0.76rem', color: 'var(--p-muted)' }}>
            {isJa ? scenario.jaDataNote : scenario.dataNote}
          </p>
        </div>
      </div>
    </section>
  )
}

// ============================================================================
// EXPORT 4: EquationAndTableStudio (Fourier, Bayes, Bridge Table Makeover)
// ============================================================================

const FOURIER_TERMS = {
  q: {
    id: 'q',
    symbol: 'q',
    color: OI.vermilion,
    textColor: TEXT_VERMILION,
    bg: '#FFF7ED',
    name: 'Heat Transfer Rate (Watts)',
    jaName: '熱流量 q (ワット, W)',
    physicalFirst:
      'Think of heat energy moving down the wire every second, like water flowing through a pipe. Our thermoelectric goal is to keep heat flow q small so a useful temperature difference survives across the nanowire.',
    jaPhysicalFirst:
      'パイプを毎秒流れる水量のように、ナノワイヤを通過する熱エネルギーの流量です。熱電発電では温度差を保つため、この熱流量 q を小さく抑えたいのが物理的な狙いです。',
    limitingCase: 'Sanity check: If q drops 8-fold while electrical current stays high, thermoelectric conversion efficiency jumps dramatically.',
    jaLimitingCase: '極限チェック: 電気は通しつつ熱流量 q だけを 8 分の 1 に絞れれば、廃熱回収効率が飛躍的に高まります。',
    spokenPhrase:
      'On the left, q in vermilion is simply the rate of heat leaking down our silicon wire each second, measured in watts.',
  },
  sign: {
    id: 'sign',
    symbol: '-',
    color: OI.slateDark,
    textColor: OI.slateDark,
    bg: '#F1F5F9',
    name: 'Downhill Direction Sign',
    jaName: '負号 - (高温から低温への向き)',
    physicalFirst:
      'Nature always moves heat downhill from hot to cold. Because temperature T decreases as position x moves toward the cold end (making dT/dx negative), the minus sign guarantees positive heat flow from Hot (300 K) to Cold (260 K).',
    jaPhysicalFirst:
      '熱は必ず高温側から低温側へ自然に流れます。位置 x が低温端へ進むと勾配 dT/dx が負になるため、先頭にマイナスを付けて「高温 300 K → 低温 260 K への流れ」を正の値に揃えています。',
    limitingCase: 'Sanity check: Swap the hot and cold ends and dT/dx flips sign, reversing heat flow automatically.',
    jaLimitingCase: '極限チェック: 高温端と低温端を入れ替えると勾配の符号が反転し、熱の向きも逆転します。',
    spokenPhrase:
      'The minus sign simply captures basic physics: heat always flows downhill from the 300-kelvin hot side toward the 260-kelvin cold side.',
  },
  k: {
    id: 'k',
    symbol: 'k',
    color: OI.blue,
    textColor: OI.blue,
    bg: '#EDF5FC',
    name: 'Thermal Conductivity (W / m·K)',
    jaName: '熱伝導率 k (W / m·K) - 本スライドの主役',
    physicalFirst:
      'In silicon, heat travels via crystal vibrations called phonons. In bulk silicon, phonons glide microns freely (k = 148 W/m·K). Shrinking the wire to 50 nanometers forces phonons to bounce off the wire walls, cutting k 8-fold to 18 W/m·K.',
    jaPhysicalFirst:
      'シリコン中の熱はフォノンという結晶振動が運びます。バルクでは長距離を滑走するため k = 148 W/m·K と大きいですが、直径 50 nm のナノワイヤに閉じ込めると壁面で散乱が起き、k が 18 W/m·K へ 8 分の 1 に激減します。',
    limitingCase: 'Sanity check: Narrower diameter → shorter phonon path length → lower k, even though the material is still pure silicon.',
    jaLimitingCase: '極限チェック: 素材は同じ純シリコンでも、径を細くするほどフォノンの平均自由行程が壁で制限され k が下がります。',
    spokenPhrase:
      'The lever we actually engineer is k in blue, thermal conductivity: confining silicon into a 50-nanometer wire scatters phonons off the walls and cuts k eight-fold.',
  },
  A: {
    id: 'A',
    symbol: 'A',
    color: OI.teal,
    textColor: TEXT_TEAL,
    bg: '#ECFDF5',
    name: 'Cross-Sectional Area (m^2)',
    jaName: '断面積 A (m^2)',
    physicalFirst:
      'The physical width of the channel available for phonons to pass through. Just like a wider hallway lets more people walk side by side, doubling cross-sectional area A doubles total heat flow q.',
    jaPhysicalFirst:
      '熱が通り抜ける通路の広さです。廊下が2倍広ければ同時に通れる人数が2倍になるのと同じく、断面積 A に比例して熱流量 q が増えます。',
    limitingCase: 'Sanity check: As area A approaches zero (a vanishingly thin filament), heat flow q approaches zero.',
    jaLimitingCase: '極限チェック: 断面積 A が 0 に近づくほど、通過できる熱量も 0 に収束します。',
    spokenPhrase:
      'A in teal is the cross-sectional area of the 50-nanometer cylinder: a wider channel lets proportionally more heat pass through.',
  },
  grad: {
    id: 'grad',
    symbol: 'dT / dx',
    color: OI.purple,
    textColor: TEXT_PURPLE,
    bg: '#FDF2F8',
    name: 'Temperature Gradient (K / m)',
    jaName: '温度勾配 dT / dx (K / m)',
    physicalFirst:
      'How steeply temperature drops across the length of the nanowire. A steep temperature cliff pushes heat fast; a flat temperature profile provides zero driving force.',
    jaPhysicalFirst:
      '長さあたりの温度の傾き (駆動力) です。温度差が急峻なほど熱は強く押し出され、両端が同じ温度なら流れは止まります。',
    limitingCase: 'Sanity check: When T_hot equals T_cold (dT/dx = 0), heat transfer stops completely (q = 0).',
    jaLimitingCase: '極限チェック: 両端が等温 (dT/dx = 0) になれば、駆動力が消えて熱流 q は完全に 0 になります。',
    spokenPhrase:
      'Finally, dT over dx in purple is the temperature steepness driving heat across the wire; if both ends reach the same temperature, that slope hits zero and heat flow stops.',
  },
}

const BAYES_PRESETS = [
  { id: '1pct', label: '1% Rare Screening', jaLabel: '有病率 1% (希少スクリーニング)', prevalence: 0.01, sick: 10, healthy: 990, tp: 10, fp: 49, blueSq: 1, vermilionSq: 5 },
  { id: '5pct', label: '5% Clinic Referral', jaLabel: '有病率 5% (外来紹介)', prevalence: 0.05, sick: 50, healthy: 950, tp: 50, fp: 48, blueSq: 5, vermilionSq: 5 },
  { id: '15pct', label: '15% High-Risk Cohort', jaLabel: '有病率 15% (高リスク群)', prevalence: 0.15, sick: 150, healthy: 850, tp: 149, fp: 43, blueSq: 15, vermilionSq: 4 },
]

const BRIDGE_BEFORE_ROWS = [
  { id: 'G-01', dead: '412.84210', live: '188.31904', stress: '124.71842', defl: '8.41920', fatigue: '31.48201', sf: '2.51942', hi: false },
  { id: 'G-02', dead: '438.19044', live: '214.90812', stress: '161.48219', defl: '11.83210', fatigue: '51.20944', sf: '1.91204', hi: true },
  { id: 'G-04', dead: '489.62018', live: '264.11890', stress: '228.47193', defl: '17.90411', fatigue: '88.24109', sf: '1.31842', hi: true },
  { id: 'G-07', dead: '451.00491', live: '231.50218', stress: '181.90432', defl: '13.21044', fatigue: '64.18902', sf: '1.68941', hi: true },
  { id: 'G-09', dead: '429.77210', live: '204.39104', stress: '149.88210', defl: '10.64012', fatigue: '46.30198', sf: '2.10482', hi: false },
  { id: 'G-11', dead: '405.11820', live: '179.40291', stress: '118.20418', defl: '7.91024', fatigue: '28.91042', sf: '2.78104', hi: false },
]

const BRIDGE_AFTER_ROWS = [
  { span: 'G-04 (Pier 2)', tag: 'RETROFIT', stress: '230', fatigue: '88%', sf: '1.3', critical: true },
  { span: 'G-07 (Mid-span)', tag: null, stress: '180', fatigue: '64%', sf: '1.7', critical: false },
  { span: 'G-02 (East Approach)', tag: null, stress: '160', fatigue: '51%', sf: '1.9', critical: false },
  { span: 'G-09 (West Approach)', tag: null, stress: '150', fatigue: '46%', sf: '2.1', critical: false },
  { span: 'All other 8 spans (range)', tag: null, stress: '110-140', fatigue: '28-42%', sf: '2.2-2.8', critical: false },
]

function FourierPanel({ isJa, speakingKey, speak, stop }) {
  const [selected, setSelected] = useState('k')
  const term = FOURIER_TERMS[selected] || FOURIER_TERMS.k

  const pickTerm = (id) => {
    stop()
    setSelected(id)
  }

  const keyActivate = (id) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      pickTerm(id)
    }
  }

  const dim = (id) => (selected === id ? 1 : 0.28)

  return (
    <div className="pr2-stack" style={{ gap: '0.95rem' }}>
      <div className="pr2-projector-stage">
        <div className="pr2-slide-canvas">
          <div>
            <p className="pr2-slide-tag">
              {isJa
                ? '視覚優先の数式提示 · 各記号をクリックして物理現象と連動確認'
                : 'VISUAL-FIRST EQUATION · CLICK ANY COLOR-CODED TERM TO HIGHLIGHT ITS PHYSICAL MEANING'}
            </p>
            <h3 className="pr2-slide-headline">
              Shrinking silicon to 50 nm nanowires cuts heat flux 8-fold by restricting thermal conductivity k
            </h3>
          </div>

          <div className="pr2-slide-body" style={{ gap: '0.45rem' }}>
            {/* Interactive Clickable Color-Coded Equation Strip */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.35rem 0.6rem',
                background: '#F8FAFC',
                border: '1px solid #CBD5E1',
                borderRadius: '10px',
              }}
              role="group"
              aria-label={isJa ? 'フーリエ熱伝導式の記号を選択' : "Select a Fourier's law equation term"}
            >
              {[
                { id: 'q', text: 'q', eqAfter: '=' },
                { id: 'sign', text: '-', eqAfter: '' },
                { id: 'k', text: 'k', eqAfter: '·' },
                { id: 'A', text: 'A', eqAfter: '·' },
                { id: 'grad', text: '(dT / dx)', eqAfter: '' },
              ].map((item) => {
                const meta = FOURIER_TERMS[item.id]
                const active = selected === item.id
                return (
                  <span key={item.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    <button
                      type="button"
                      onClick={() => pickTerm(item.id)}
                      aria-pressed={active}
                      style={{
                        border: `2px solid ${active ? meta.color : '#CBD5E1'}`,
                        background: active ? meta.bg : '#FFFFFF',
                        color: active ? meta.textColor : '#475569',
                        opacity: active ? 1 : 0.72,
                        borderRadius: '8px',
                        padding: '0.2rem 0.62rem',
                        fontSize: 'clamp(0.95rem, 1.55vw, 1.25rem)',
                        fontWeight: 700,
                        fontFamily: 'Georgia, "Times New Roman", serif',
                        cursor: 'pointer',
                      }}
                    >
                      {item.text}
                    </button>
                    {item.eqAfter && (
                      <span style={{ fontSize: '1.1rem', fontWeight: 700, color: '#64748B' }}>{item.eqAfter}</span>
                    )}
                  </span>
                )
              })}
            </div>

            {/* Interactive SVG Silicon Nanowire Physical Diagram */}
            <svg
              viewBox="0 0 800 238"
              width="100%"
              style={{ display: 'block', maxHeight: '100%' }}
              role="img"
              aria-label="Silicon nanowire physical illustration linked to Fourier thermal conductivity equation"
            >
              {/* Temperature Gradient Roof Line (dT / dx) - label sits cleanly above slope with zero intersection */}
              <g
                opacity={dim('grad')}
                onClick={() => pickTerm('grad')}
                onKeyDown={keyActivate('grad')}
                role="button"
                tabIndex={0}
                aria-label="Highlight temperature gradient dT/dx"
                style={{ cursor: 'pointer' }}
              >
                <text x="310" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill={TEXT_PURPLE}>
                  Temperature slope dT / dx (300 K → 260 K across dx)
                </text>
                <line x1="126" y1="30" x2="496" y2="60" stroke={OI.purple} strokeWidth="3.2" />
                <circle cx="126" cy="30" r="4.5" fill={OI.purple} />
                <circle cx="496" cy="60" r="4.5" fill={OI.purple} />
              </g>

              {/* Hot Source Block (Left) */}
              <rect x="24" y="82" width="98" height="112" rx="8" fill="#FFF7ED" stroke={OI.vermilion} strokeWidth="1.6" />
              <text x="73" y="130" textAnchor="middle" fontSize="13" fontWeight="700" fill={TEXT_VERMILION}>Hot End</text>
              <text x="73" y="151" textAnchor="middle" fontSize="14" fontWeight="700" fill={OI.ink}>300 K</text>

              {/* Cold Sink Block (Right) */}
              <rect x="498" y="82" width="98" height="112" rx="8" fill="#EDF5FC" stroke={OI.blue} strokeWidth="1.6" />
              <text x="547" y="130" textAnchor="middle" fontSize="13" fontWeight="700" fill={OI.blue}>Cold End</text>
              <text x="547" y="151" textAnchor="middle" fontSize="14" fontWeight="700" fill={OI.ink}>260 K</text>

              {/* 50 nm Silicon Nanowire Cylinder */}
              <rect x="122" y="100" width="376" height="76" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.8" />
              <text x="310" y="192" textAnchor="middle" fontSize="11.2" fontWeight="600" fill={OI.slateDark}>
                50 nm Silicon Nanowire (diameter = 50 nm)
              </text>

              {/* Cross-Sectional Area Ring A */}
              <g
                opacity={dim('A')}
                onClick={() => pickTerm('A')}
                onKeyDown={keyActivate('A')}
                role="button"
                tabIndex={0}
                aria-label="Highlight cross-sectional area A"
                style={{ cursor: 'pointer' }}
              >
                <ellipse cx="166" cy="138" rx="14" ry="38" fill="rgba(0, 158, 115, 0.26)" stroke={OI.teal} strokeWidth="2.8" />
                <text x="166" y="218" textAnchor="middle" fontSize="12" fontWeight="700" fill={TEXT_TEAL}>Area A</text>
                <line x1="166" y1="178" x2="166" y2="202" stroke={OI.teal} strokeWidth="1.5" />
              </g>

              {/* Phonon Boundary Scattering Path (k) */}
              <g
                opacity={dim('k')}
                onClick={() => pickTerm('k')}
                onKeyDown={keyActivate('k')}
                role="button"
                tabIndex={0}
                aria-label="Highlight thermal conductivity k and phonon wall scattering"
                style={{ cursor: 'pointer' }}
              >
                <polyline
                  points="190,138 232,104 278,172 324,104 370,172 416,104 462,172 488,138"
                  fill="none"
                  stroke={OI.blue}
                  strokeWidth="3"
                />
                {[
                  [232, 104], [278, 172], [324, 104], [370, 172], [416, 104], [462, 172],
                ].map(([bx, by], idx) => (
                  <circle key={idx} cx={bx} cy={by} r="4.5" fill={OI.blue} stroke="#FFFFFF" strokeWidth="1.2" />
                ))}
                <text x="372" y="220" textAnchor="middle" fontSize="12" fontWeight="700" fill={OI.blue}>
                  k: Wall scattering caps phonon path
                </text>
              </g>

              {/* Heat Flow Arrows (q) */}
              <g
                opacity={dim('q')}
                onClick={() => pickTerm('q')}
                onKeyDown={keyActivate('q')}
                role="button"
                tabIndex={0}
                aria-label="Highlight heat transfer rate q"
                style={{ cursor: 'pointer' }}
              >
                {[120, 138, 156].map((ay) => (
                  <g key={ay}>
                    <line x1="210" y1={ay} x2="454" y2={ay} stroke={OI.vermilion} strokeWidth="2.8" />
                    <polygon points={`462,${ay} 450,${ay - 5} 450,${ay + 5}`} fill={OI.vermilion} />
                  </g>
                ))}
                <rect x="278" y="125" width="108" height="24" rx="6" fill="#FFF7ED" stroke={OI.vermilion} strokeWidth="1.4" />
                <text x="332" y="141" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={TEXT_VERMILION}>Heat flux q (W)</text>
              </g>

              {/* Downhill Minus Sign Direction Cue */}
              <g
                opacity={dim('sign')}
                onClick={() => pickTerm('sign')}
                onKeyDown={keyActivate('sign')}
                role="button"
                tabIndex={0}
                aria-label="Highlight minus sign downhill direction"
                style={{ cursor: 'pointer' }}
              >
                <line x1="220" y1="90" x2="404" y2="90" stroke={OI.slateDark} strokeWidth="2.4" />
                <polygon points="412,90 401,85 401,95" fill={OI.slateDark} />
                <text x="310" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill={OI.slateDark}>
                  - sign: flows downhill Hot → Cold
                </text>
              </g>

              {/* Right Inset: Bulk vs 50 nm Nanowire Quantitative Proof */}
              <rect x="614" y="44" width="170" height="172" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
              <text x="699" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill={OI.ink}>Conductivity k (300 K)</text>

              <text x="628" y="94" fontSize="11" fill={OI.slateDark}>Bulk Silicon</text>
              <rect x="628" y="102" width="136" height="18" rx="4" fill="#CBD5E1" />
              <text x="628" y="134" fontSize="11.5" fontWeight="700" fill={OI.slate}>148 W/m·K</text>

              <text x="628" y="158" fontSize="11" fontWeight="700" fill={OI.blue}>50 nm Nanowire</text>
              <rect x="628" y="166" width="18" height="18" rx="4" fill={OI.blue} />
              <text x="654" y="179" fontSize="12" fontWeight="700" fill={OI.blue}>18 W/m·K</text>
              <text x="628" y="199" fontSize="11" fontWeight="700" fill={OI.blue}>8x lower thermal k</text>
            </svg>
          </div>

          <div className="pr2-slide-foot">
            <span>{DATA_PROVENANCE_EN} · Condensed Matter Physics</span>
            <span>Active Term: {term.symbol}</span>
          </div>
        </div>
      </div>

      {/* 2-Column Inspector: Physical Meaning (Left) + Spoken Walkthrough (Right) */}
      <div className="pr2-slide-inspector">
        <div className="pr2-inspector-col">
          <span className="pr2-kicker" style={{ display: 'block', marginBottom: '0.2rem' }}>
            {isJa ? '記号の物理的意味' : 'Physical Meaning First'}
          </span>
          <strong style={{ display: 'block', color: term.textColor, marginBottom: '0.3rem', fontSize: '0.96rem' }}>
            {term.symbol} : {isJa ? term.jaName : term.name}
          </strong>
          <p style={{ margin: '0 0 0.4rem', fontSize: '0.88rem', lineHeight: 1.6, color: 'var(--p-body)' }}>
            {isJa ? term.jaPhysicalFirst : term.physicalFirst}
          </p>
          <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--p-ink-soft)' }}>
            <strong>{isJa ? '直感の検証:' : 'Limiting-Case Check:'}</strong> {isJa ? term.jaLimitingCase : term.limitingCase}
          </p>
        </div>

        <div className="pr2-inspector-col">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
            <span className="pr2-kicker" style={{ margin: 0 }}>
              {isJa ? '口頭ナレーション' : 'Spoken Term Explanation'}
            </span>
            <button
              type="button"
              className="pr2-btn pr2-btn-sm pr2-btn-primary"
              onClick={() => speak(term.spokenPhrase, `fourier-${term.id}`)}
            >
              {speakingKey === `fourier-${term.id}`
                ? isJa ? '■ 停止' : '■ Stop'
                : isJa ? '▶ 英語音声を聴く' : '▶ Listen'}
            </button>
          </div>
          <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.64, color: 'var(--p-ink)' }}>
            "{term.spokenPhrase}"
          </p>
        </div>
      </div>
    </div>
  )
}

function BayesPanel({ isJa, speakingKey, speak, stop }) {
  const [presetId, setPresetId] = useState('1pct')
  const [stage, setStage] = useState(2) // Default Stage 2: visual geometry BEFORE P(H|E)!
  const rawUid = useId()
  const hatchId = `pr2-bayes-hatch-${rawUid.replace(/[^a-zA-Z0-9_-]/g, '')}`

  const preset = BAYES_PRESETS.find((p) => p.id === presetId) || BAYES_PRESETS[0]
  const totalPos = preset.tp + preset.fp
  const posteriorPct = Math.round((preset.tp / totalPos) * 100)
  const healthyNeg = preset.healthy - preset.fp

  const bayesWalkthrough =
    preset.id === '1pct'
      ? 'Imagine screening 1,000 people for a rare condition that affects 1 percent, meaning 10 people have it and 990 do not. Our 99 percent sensitive test catches virtually all 10 true cases in solid blue. However, a 5 percent false-alarm rate applied to 990 healthy people still generates 49 false positives in hatched vermilion. Looking only at the 59 positive tests, just 10 truly have the disease, which is why the posterior probability is only 17 percent.'
      : `Out of 1,000 people screened at ${Math.round(preset.prevalence * 100)} percent prevalence, ${preset.sick} have the condition and ${preset.healthy} do not. The test produces ${preset.tp} true positives in blue and ${preset.fp} false alarms in vermilion, giving a posterior probability of ${posteriorPct} percent.`

  return (
    <div className="pr2-stack">
      {/* Stage Controls + Prevalence Explorer */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem' }}>
        <div className="pr2-segmented" role="group" aria-label={isJa ? 'ベイズ説明のステップ' : 'Bayesian visual-first stage'}>
          <button type="button" className={stage === 1 ? 'is-active' : ''} onClick={() => setStage(1)}>
            {isJa ? '1. 事前分布 (母集団)' : '1. Base Rate Prior'}
          </button>
          <button type="button" className={stage === 2 ? 'is-active' : ''} onClick={() => setStage(2)}>
            {isJa ? '2. 100マス幾何 (数式前)' : '2. 100-Square Geometry (Before Math)'}
          </button>
          <button type="button" className={stage === 3 ? 'is-active' : ''} onClick={() => setStage(3)}>
            {isJa ? '3. P(H|E) 数式を対応付け' : '3. Reveal P(H|E) Formula'}
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }} role="group" aria-label={isJa ? '有病率の切替' : 'Prevalence base rate'}>
          {BAYES_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`pr2-pill ${presetId === p.id ? 'is-active' : ''}`}
              onClick={() => {
                stop()
                setPresetId(p.id)
              }}
            >
              {isJa ? p.jaLabel : p.label}
            </button>
          ))}
        </div>
      </div>

      {/* 16:9 Bayesian Icon-Area Geometry Canvas */}
      <div className="pr2-projector-stage">
        <div className="pr2-slide-canvas">
          <div>
            <p className="pr2-slide-tag">
              {stage < 3
                ? isJa ? '数式より先に面積で直感を作る · 100マス = 1,000人 (1マス = 10人)' : 'GEOMETRY BEFORE SYMBOLS · 100-SQUARE ICON GRID (EACH SQUARE = 10 OF 1,000 PEOPLE)'
                : isJa ? '面積比をベイズの定理 P(H|E) へ 1対1 対応付け' : 'MAPPING VISUAL AREA RATIO DIRECTLY ONTO BAYES\' THEOREM P(H|E)'}
            </p>
            <h3 className="pr2-slide-headline">
              {preset.id === '1pct'
                ? 'At 1% prevalence, false positives outnumber true positives 5 to 1 despite 95% specificity'
                : `At ${Math.round(preset.prevalence * 100)}% prevalence, a positive test indicates ${posteriorPct}% true probability (${preset.tp} of ${totalPos})`}
            </h3>
          </div>

          <div className="pr2-slide-body">
            <svg
              viewBox="0 0 800 316"
              width="100%"
              style={{ display: 'block', maxHeight: '100%' }}
              role="img"
              aria-label={`100-square Bayesian icon-area grid showing ${preset.tp} true positives versus ${preset.fp} false positives out of 1000 screened people`}
            >
              <defs>
                <pattern id={hatchId} width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                  <rect width="6" height="6" fill={OI.vermilion} />
                  <line x1="0" y1="0" x2="0" y2="6" stroke="#FFFFFF" strokeWidth="2" opacity="0.55" />
                </pattern>
              </defs>

              {/* Left: 10x10 Icon Area Grid (100 squares = 1,000 screened people) */}
              <text x="26" y="20" fontSize="12" fontWeight="700" fill={OI.ink}>
                1,000 Screened People (100 squares · 1 square = 10 people)
              </text>

              {Array.from({ length: 100 }, (_, idx) => {
                const col = idx % 10
                const row = Math.floor(idx / 10)
                const sx = 26 + col * 24
                const sy = 32 + row * 24
                const isSick = idx < preset.blueSq
                const isFalsePos = stage >= 2 && idx >= preset.blueSq && idx < preset.blueSq + preset.vermilionSq
                const fadeHealthy = stage === 3 && !isSick && !isFalsePos

                let fill = '#E2E8F0'
                let stroke = '#CBD5E1'
                if (isSick) {
                  fill = OI.blue
                  stroke = '#005688'
                } else if (isFalsePos) {
                  fill = `url(#${hatchId})`
                  stroke = TEXT_VERMILION
                }
                return (
                  <rect
                    key={idx}
                    x={sx}
                    y={sy}
                    width="20"
                    height="20"
                    rx="3"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isSick || isFalsePos ? 1.4 : 0.8}
                    opacity={fadeHealthy ? 0.22 : 1}
                  />
                )
              })}

              <text x="26" y="304" fontSize="10.8" fill={OI.slate}>
                Test specs: 99% sensitivity (catches true cases) · 95% specificity (5% false alarms among healthy)
              </text>

              {/* Right Panel: Step-Synced Natural Frequency to Bayes Formula */}
              <g transform="translate(302, 26)">
                {/* Legend / Natural frequency cards */}
                <rect x="0" y="0" width="474" height="72" rx="10" fill="#EDF5FC" stroke={OI.blue} strokeWidth="1.5" />
                <rect x="16" y="18" width="18" height="18" rx="3" fill={OI.blue} />
                <text x="44" y="32" fontSize="13.5" fontWeight="700" fill={OI.blue}>
                  {preset.tp} True Positives (Condition Present)
                </text>
                <text x="44" y="54" fontSize="11.5" fill={OI.slateDark}>
                  {preset.sick} of 1,000 have the condition ({Math.round(preset.prevalence * 100)}% base rate) · ~99% caught
                </text>

                {stage >= 2 ? (
                  <g>
                    <rect x="0" y="84" width="474" height="72" rx="10" fill="#FFF7ED" stroke={OI.vermilion} strokeWidth="1.5" />
                    <rect x="16" y="102" width="18" height="18" rx="3" fill={`url(#${hatchId})`} stroke={TEXT_VERMILION} />
                    <text x="44" y="116" fontSize="13.5" fontWeight="700" fill={TEXT_VERMILION}>
                      {preset.fp} False Positives (Healthy, Wrong Alarm)
                    </text>
                    <text x="44" y="138" fontSize="11.5" fill={OI.slateDark}>
                      5% false-alarm rate applied to {preset.healthy} healthy people ({healthyNeg} test negative)
                    </text>
                  </g>
                ) : (
                  <g>
                    <rect x="0" y="84" width="474" height="72" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
                    <rect x="16" y="98" width="18" height="18" rx="3" fill="#E2E8F0" stroke="#94A3B8" />
                    <text x="44" y="110" fontSize="13.5" fontWeight="700" fill={OI.slateDark}>
                      {preset.healthy} Healthy People ({100 - Math.round(preset.prevalence * 100)}% of population)
                    </text>
                    <text x="44" y="130" fontSize="11.2" fill={OI.slate}>
                      Click Stage 2 to apply this test (99% sensitivity, 95% specificity)
                    </text>
                    <text x="44" y="146" fontSize="11.2" fill={OI.slate}>
                      before showing any formula.
                    </text>
                  </g>
                )}

                {/* Bottom Card: Stage 2 shows plain ratio; Stage 3 maps onto P(H|E) */}
                {stage === 2 && (
                  <g>
                    <rect x="0" y="170" width="474" height="86" rx="10" fill="#FFFFFF" stroke="#1D3F6E" strokeWidth="1.8" />
                    <text x="18" y="196" fontSize="12.5" fontWeight="700" fill="#1D3F6E">
                      INTUITION BEFORE SYMBOLS (ZOOM ON ALL POSITIVE TESTS):
                    </text>
                    <text x="18" y="222" fontSize="14.5" fontWeight="700" fill={OI.ink}>
                      True cases among positives = {preset.tp} / ({preset.tp} + {preset.fp}) = {posteriorPct}%
                    </text>
                    <text x="18" y="244" fontSize="11.2" fill={OI.slateDark}>
                      Zero algebra needed: the large healthy pool creates {preset.fp} vermilion alarms!
                    </text>
                  </g>
                )}

                {stage === 3 && (
                  <g>
                    <rect x="0" y="170" width="474" height="86" rx="10" fill="#F8FAFC" stroke={OI.blue} strokeWidth="1.8" />
                    <text x="18" y="194" fontSize="11.5" fontWeight="700" fill={OI.blue}>
                      NOW MAP THE GEOMETRY DIRECTLY ONTO BAYES' FORMULA:
                    </text>
                    <text x="18" y="220" fontSize="14.5" fontFamily="Georgia, serif" fontWeight="700" fill={OI.ink}>
                      P(H | E) ={' '}
                      <tspan fill={OI.blue}>{preset.tp} true pos</tspan>
                      {' / ('}
                      <tspan fill={OI.blue}>{preset.tp}</tspan>
                      {' + '}
                      <tspan fill={TEXT_VERMILION}>{preset.fp} false pos</tspan>
                      {') = '}
                      <tspan fill={OI.blue}>{posteriorPct}%</tspan>
                    </text>
                    <text x="18" y="243" fontSize="11" fill={OI.slateDark}>
                      P(H|E) = [P(E|H) · P(H)] / [P(E|H) · P(H) + P(E|~H) · P(~H)]
                    </text>
                  </g>
                )}
              </g>
            </svg>
          </div>

          <div className="pr2-slide-foot">
            <span>{DATA_PROVENANCE_EN} · Mathematics &amp; Biostatistics</span>
            <span>{stage < 3 ? 'Natural Frequency Geometry (Pre-Formula)' : 'Color-Matched P(H|E) Revealed'}</span>
          </div>
        </div>
      </div>

      {/* 2-Column Inspector: Visual-First Rationale + Spoken Walkthrough */}
      <div className="pr2-slide-inspector">
        <div className="pr2-inspector-col">
          <span className="pr2-kicker" style={{ display: 'block', marginBottom: '0.2rem' }}>
            {isJa ? '自然頻度アプローチ (Gigerenzer / 3Blue1Brown)' : 'Natural Frequency Geometry'}
          </span>
          <p style={{ margin: 0, fontSize: '0.87rem', lineHeight: 1.58, color: 'var(--p-body)' }}>
            {isJa
              ? 'ベイズの定理を文字式から始めると聴衆の大半が事前確率を見落とします。1,000人の100マス面積比を先に見せてから式 P(H|E) へ対応付けることで、直感と厳密さが一致します。'
              : 'Showing the 100-square area ratio of 10 true cases versus 49 false alarms before revealing P(H|E) prevents base-rate neglect while keeping the formal equation exact.'}
          </p>
        </div>
        <div className="pr2-inspector-col">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
            <span className="pr2-kicker" style={{ margin: 0 }}>
              {isJa ? '20秒 口頭ウォークスルー' : 'Spoken Walkthrough'}
            </span>
            <button
              type="button"
              className="pr2-btn pr2-btn-sm pr2-btn-primary"
              onClick={() => speak(bayesWalkthrough, `bayes-${preset.id}`)}
            >
              {speakingKey === `bayes-${preset.id}`
                ? isJa ? '■ 停止' : '■ Stop'
                : isJa ? '▶ 英語音声を聴く' : '▶ Listen'}
            </button>
          </div>
          <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.62 }}>
            "{bayesWalkthrough}"
          </p>
        </div>
      </div>
    </div>
  )
}

function BridgeTablePanel({ isJa, speakingKey, speak }) {
  const [tableMode, setTableMode] = useState('after')
  const [dimContext, setDimContext] = useState(true)

  const tableWalkthrough =
    'We audited all twelve highway girders and sorted them here from lowest to highest safety margin, where structural code requires at least 1.5. Eleven of twelve spans sit safely between 1.7 and 2.8. Only Pier Span G-04 at the top drops to 1.3 with 88 percent of its fatigue life used, which is why we recommend focusing 100 percent of Q3 retrofit funding on G-04.'

  return (
    <div className="pr2-stack" style={{ gap: '0.95rem' }}>
      <div className="pr2-stage-toolbar">
        <div className="pr2-segmented" role="group" aria-label={isJa ? '表の改善前後切替' : 'Toggle table Before vs After'}>
          <button type="button" className={tableMode === 'before' ? 'is-active' : ''} onClick={() => setTableMode('before')}>
            {isJa ? 'Before (5桁生データ表)' : 'Before'}
          </button>
          <button type="button" className={tableMode === 'after' ? 'is-active' : ''} onClick={() => setTableMode('after')}>
            {isJa ? 'After (Ehrenberg 2桁整理表)' : 'After'}
          </button>
        </div>

        {tableMode === 'after' && (
          <button
            type="button"
            className={`pr2-btn pr2-btn-sm ${dimContext ? 'pr2-btn-primary' : ''}`}
            onClick={() => setDimContext((v) => !v)}
            aria-pressed={dimContext}
          >
            {dimContext
              ? isJa ? '減光フォーカス: ON' : 'Contrast Dimming: ON'
              : isJa ? '減光フォーカス: OFF' : 'Contrast Dimming: OFF'}
          </button>
        )}
      </div>

      {/* 16:9 Slide Canvas with Live HTML Presentation Table */}
      <div className="pr2-projector-stage">
        <div className={`pr2-slide-canvas ${tableMode === 'before' ? 'is-cluttered' : ''}`}>
          <div>
            <p className="pr2-slide-tag">
              {tableMode === 'before'
                ? isJa ? '改善前 · 5桁小数 + 重い格子罫線 + アルファベット順で危険桁が埋没' : 'BEFORE · 5-DECIMAL RAW SPREADSHEET + HEAVY CAGE GRID + ALPHABETICAL ORDER'
                : isJa ? '改善後 · 2桁丸め + 縦罫線ゼロ + リスク順ソート + 単一行強調' : 'AFTER · EHRENBERG 2-DIGIT ROUNDING + ZERO VERTICAL RULES + SORTED BY RISK'}
            </p>
            <h3 className="pr2-slide-headline">
              {tableMode === 'before'
                ? 'GIRDER AUDIT SUMMARY TABLE'
                : 'Only Pier Span G-04 falls below the 1.5 safety threshold and requires immediate retrofit'}
            </h3>
          </div>

          <div className="pr2-slide-body" style={{ overflowX: 'auto', justifyContent: 'center' }}>
            {tableMode === 'before' ? (
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: 'clamp(0.62rem, 0.92vw, 0.78rem)',
                  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                  background: '#FFFFFF',
                }}
                aria-label="Before bridge girder spreadsheet table with 5 decimal places and heavy black gridlines"
              >
                <thead>
                  <tr style={{ background: '#D1D5DB' }}>
                    {['Girder_ID', 'DeadLoad_kN', 'LiveLoad_kN', 'PeakStress_MPa', 'Deflection_mm', 'Fatigue_Pct', 'SafetyFactor'].map((h) => (
                      <th key={h} style={{ border: '2px solid #111827', padding: '0.32rem 0.35rem', textAlign: 'center', color: '#111827' }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {BRIDGE_BEFORE_ROWS.map((r) => (
                    <tr key={r.id} style={{ background: r.hi ? '#FEE2E2' : '#FFFFFF' }}>
                      <td style={{ border: '1.5px solid #111827', padding: '0.28rem 0.35rem', textAlign: 'center' }}>{r.id}</td>
                      <td style={{ border: '1.5px solid #111827', padding: '0.28rem 0.35rem', textAlign: 'center' }}>{r.dead}</td>
                      <td style={{ border: '1.5px solid #111827', padding: '0.28rem 0.35rem', textAlign: 'center' }}>{r.live}</td>
                      <td style={{ border: '1.5px solid #111827', padding: '0.28rem 0.35rem', textAlign: 'center' }}>{r.stress}</td>
                      <td style={{ border: '1.5px solid #111827', padding: '0.28rem 0.35rem', textAlign: 'center' }}>{r.defl}</td>
                      <td style={{ border: '1.5px solid #111827', padding: '0.28rem 0.35rem', textAlign: 'center' }}>{r.fatigue}</td>
                      <td style={{ border: '1.5px solid #111827', padding: '0.28rem 0.35rem', textAlign: 'center' }}>{r.sf}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: 'clamp(0.74rem, 1.12vw, 0.96rem)',
                  fontVariantNumeric: 'tabular-nums',
                }}
                aria-label="Redesigned Ehrenberg bridge girder safety table spotlighting Pier Span G-04"
              >
                <thead>
                  <tr style={{ borderBottom: '2px solid #334155' }}>
                    <th style={{ textAlign: 'left', padding: '0.45rem 0.7rem', color: '#334155', fontWeight: 700 }}>
                      Girder Span
                    </th>
                    <th style={{ textAlign: 'right', padding: '0.45rem 0.7rem', color: '#334155', fontWeight: 700 }}>
                      Peak Stress (MPa)
                    </th>
                    <th style={{ textAlign: 'right', padding: '0.45rem 0.7rem', color: '#334155', fontWeight: 700 }}>
                      Fatigue Life Used (%)
                    </th>
                    <th style={{ textAlign: 'right', padding: '0.45rem 0.7rem', color: '#334155', fontWeight: 700 }}>
                      Safety Factor (Min &gt;= 1.5)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {BRIDGE_AFTER_ROWS.map((row) => {
                    const rowOpacity = row.critical ? 1 : dimContext ? 0.56 : 1
                    return (
                      <tr
                        key={row.span}
                        style={{
                          background: row.critical ? '#FFF7ED' : 'transparent',
                          borderBottom: '1px solid #E2E8F0',
                          borderLeft: row.critical ? `4px solid ${OI.vermilion}` : '4px solid transparent',
                          opacity: rowOpacity,
                          transition: 'opacity 0.16s ease',
                        }}
                      >
                        <td
                          style={{
                            textAlign: 'left',
                            padding: '0.52rem 0.7rem',
                            fontWeight: row.critical ? 700 : 500,
                            color: row.critical ? TEXT_VERMILION : '#1E293B',
                          }}
                        >
                          {row.critical ? '> ' : ''}
                          {row.span}{' '}
                          {row.tag && (
                            <span
                              style={{
                                display: 'inline-block',
                                marginLeft: '0.35rem',
                                padding: '0.08rem 0.42rem',
                                fontSize: '0.72em',
                                fontWeight: 700,
                                borderRadius: '4px',
                                background: TEXT_VERMILION,
                                color: '#FFFFFF',
                                verticalAlign: 'middle',
                              }}
                            >
                              {row.tag}
                            </span>
                          )}
                        </td>
                        <td
                          style={{
                            textAlign: 'right',
                            padding: '0.52rem 0.7rem',
                            fontWeight: row.critical ? 700 : 500,
                            color: row.critical ? TEXT_VERMILION : '#334155',
                          }}
                        >
                          {row.stress}
                        </td>
                        <td
                          style={{
                            textAlign: 'right',
                            padding: '0.52rem 0.7rem',
                            fontWeight: row.critical ? 700 : 500,
                            color: row.critical ? TEXT_VERMILION : '#334155',
                          }}
                        >
                          {row.fatigue}
                        </td>
                        <td
                          style={{
                            textAlign: 'right',
                            padding: '0.52rem 0.7rem',
                            fontWeight: row.critical ? 700 : 500,
                            color: row.critical ? TEXT_VERMILION : '#334155',
                          }}
                        >
                          {row.sf}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            )}
          </div>

          <div className="pr2-slide-foot">
            <span>{DATA_PROVENANCE_EN} · Structural Engineering (HL-93 Viaduct Audit)</span>
            <span>{tableMode === 'before' ? '5-Decimal Raw Export' : 'Full 12-span audit in Appendix B2'}</span>
          </div>
        </div>
      </div>

      {/* 2-Column Inspector: 5-Step Table Protocol (Left) + Spoken Walkthrough (Right) */}
      <div className="pr2-slide-inspector">
        <div className="pr2-inspector-col">
          <span className="pr2-kicker" style={{ display: 'block', marginBottom: '0.3rem' }}>
            {isJa ? 'Ehrenberg (1977) & Few (2012) の5原則' : '5-Step Table Protocol (Ehrenberg & Few)'}
          </span>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.85rem', lineHeight: 1.62, color: 'var(--p-body)' }}>
            <li>{isJa ? '縦罫線と外枠を全廃し、水平線と余白で視線を導く' : 'Delete all vertical gridlines and outer cell cages.'}</li>
            <li>{isJa ? '有効数字2桁へ丸め (228.47193 → 230)、単位をヘッダへ移動' : 'Round to two effective digits (228.47193 → 230) and move units into headers.'}</li>
            <li>{isJa ? 'アルファベット順ではなく安全率の低い危険順に並べ替える' : 'Sort by meaning (lowest safety factor first), never alphabetically.'}</li>
            <li>{isJa ? '数値は右揃え・等幅数字 (tabular-nums) で桁位置を揃える' : 'Right-align tabular numerals so decimal points stack vertically.'}</li>
            <li>{isJa ? '注目行 (G-04) だけ左アクセント + [RETROFIT] で強調' : 'Dim compliant rows and spotlight only G-04 with non-color [RETROFIT] tag.'}</li>
          </ul>
        </div>

        <div className="pr2-inspector-col">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.45rem', marginBottom: '0.45rem' }}>
            <span className="pr2-kicker" style={{ margin: 0 }}>
              {isJa ? '表を口頭で案内する英語モデル' : 'Spoken Table Walkthrough'}
            </span>
            <button
              type="button"
              className="pr2-btn pr2-btn-sm pr2-btn-primary"
              onClick={() => speak(tableWalkthrough, 'bridge-table')}
            >
              {speakingKey === 'bridge-table'
                ? isJa ? '■ 停止' : '■ Stop'
                : isJa ? '▶ 英語音声を聴く' : '▶ Listen'}
            </button>
          </div>
          <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.62 }}>
            "{tableWalkthrough}"
          </p>
        </div>
      </div>
    </div>
  )
}

export function EquationAndTableStudio({ defaultTab = 'fourier' }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const validTabs = ['fourier', 'bayes', 'bridge-table']
  const initialTab = validTabs.includes(defaultTab) ? defaultTab : 'fourier'
  const [activeTab, setActiveTab] = useState(initialTab)
  const { speakingKey, speak, stop } = useSpokenWalkthrough()

  useEffect(() => {
    if (validTabs.includes(defaultTab)) {
      setActiveTab(defaultTab)
      stop()
    }
  }, [defaultTab, stop])

  const switchTab = (next) => {
    stop()
    setActiveTab(next)
  }

  return (
    <section className="pr2-panel pr2-stack" style={{ gap: '0.95rem' }} aria-label={isJa ? '数式・ベイズ面積・表デザインスタジオ' : 'Equation, Visual Geometry, and Table Studio'}>
      <div className="pr2-stage-toolbar">
        <div className="pr2-segmented" role="tablist" aria-label={isJa ? 'スタジオ切替' : 'Equation and Table Studio Tabs'}>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'fourier'}
            className={activeTab === 'fourier' ? 'is-active' : ''}
            onClick={() => switchTab('fourier')}
          >
            {isJa ? '1. 物理学: フーリエ熱伝導式' : '1. Fourier Equation'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'bayes'}
            className={activeTab === 'bayes' ? 'is-active' : ''}
            onClick={() => switchTab('bayes')}
          >
            {isJa ? '2. 数学: ベイズ 100マス面積' : '2. Bayesian 100-Square Grid'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'bridge-table'}
            className={activeTab === 'bridge-table' ? 'is-active' : ''}
            onClick={() => switchTab('bridge-table')}
          >
            {isJa ? '3. 構造工学: 橋梁点検表' : '3. Bridge Table Makeover'}
          </button>
        </div>

        <span style={{ fontSize: '0.78rem', color: 'var(--p-muted)' }}>
          {isJa ? DATA_PROVENANCE_JA : DATA_PROVENANCE_EN}
        </span>
      </div>

      {activeTab === 'fourier' && (
        <FourierPanel isJa={isJa} speakingKey={speakingKey} speak={speak} stop={stop} />
      )}
      {activeTab === 'bayes' && (
        <BayesPanel isJa={isJa} speakingKey={speakingKey} speak={speak} stop={stop} />
      )}
      {activeTab === 'bridge-table' && (
        <BridgeTablePanel isJa={isJa} speakingKey={speakingKey} speak={speak} />
      )}
    </section>
  )
}
