// Theme-native editorial diagrams and real exam photography specimens
// complementing TOEIC study cards across all 6 Artico themes (including Ink).

import React, { useState } from 'react'
import type { ToeicVisualFigureId } from '../types/toeic'
import { toeicAssetUrl } from './ToeicAnnotatedText'

interface Props {
  id: ToeicVisualFigureId
  ja: boolean
}

function Part1PhotoSpecimens({ ja }: { ja: boolean }) {
  const [examBw, setExamBw] = useState(false)
  const items = [
    {
      key: 'one',
      src: 'assets/toeic/part1/p1-study-01.jpg',
      alt: ja
        ? '1人写真の例：保護眼鏡をかけて実験機器のダイヤルを回す技術者'
        : '1-person photo example: a technician wearing safety glasses adjusting a dial on lab equipment',
      title: ja ? '1人写真' : '1 Person',
      detail: ja ? '手元・視線・着用状態を確認' : 'Check hands, gaze, and attire',
      cue: 'wearing vs. putting on',
      tone: 'cue',
    },
    {
      key: 'group',
      src: 'assets/toeic/part1/p1-study-group.jpg',
      alt: ja
        ? '複数人写真の例：テーブルで資料を見る2人と立って話す同僚たち'
        : 'Group scene example: colleagues reviewing documents at a table while others stand nearby',
      title: ja ? '複数人写真' : 'Group Scene',
      detail: ja ? '全員の共通動作 vs 1人の動き' : 'Shared action vs. one person',
      cue: 'some / one of the men',
      tone: 'cue',
    },
    {
      key: 'empty',
      src: 'assets/toeic/part1/p1-study-02-hall.jpg',
      alt: ja
        ? '無人写真の例：演台に向かって木の椅子が並んだ無人の会議室'
        : 'Empty scene example: rows of wooden chairs facing a podium in an empty sunlit hall',
      title: ja ? '無人写真 (0人)' : 'Empty Scene (0)',
      detail: ja ? 'is/are being + p.p. は即除外' : 'Eliminate "is/are being + p.p."',
      cue: 'have been set up = OK',
      tone: 'ans',
    },
  ] as const

  return (
    <figure className="tcf-figure tcf-photo-showcase" aria-label={ja ? 'Part 1 写真3分類の実例' : 'Part 1 three photo archetypes'}>
      <div className="tcf-showcase-bar">
        <span className="tcf-showcase-hint">
          {ja ? '本番で出る3つの写真タイプ' : 'The 3 real exam photo types'}
        </span>
        <button
          type="button"
          className={`tcf-bw-toggle${examBw ? ' is-on' : ''}`}
          aria-pressed={examBw}
          onClick={() => setExamBw((v) => !v)}
        >
          <span>{ja ? '本番モノクロ表示' : 'Exam B&W'}</span>
        </button>
      </div>

      <div className="tcf-photo-trio">
        {items.map((item) => (
          <div key={item.key} className="tcf-specimen-card">
            <div className={`tcf-specimen-img${examBw ? ' is-bw' : ''}`}>
              <img src={toeicAssetUrl(item.src)} alt={item.alt} loading="lazy" />
            </div>
            <div className="tcf-specimen-copy">
              <strong>{item.title}</strong>
              <span className="tcf-specimen-detail">{item.detail}</span>
              <span className={`tcf-specimen-cue is-${item.tone}`}>{item.cue}</span>
            </div>
          </div>
        ))}
      </div>
    </figure>
  )
}

export function ToeicVisualFigure({ id, ja }: Props) {
  switch (id) {
    case 'listening-timeline':
      return (
        <figure className="tcf-figure" aria-label={ja ? 'リスニング45分の流れ' : '45-minute Listening flow'}>
          <svg viewBox="0 0 640 132" role="img" aria-hidden="true">
            <rect x="8" y="20" width="90" height="58" rx="12" className="tcf-box-soft" />
            <text x="53" y="44" textAnchor="middle" className="tcf-svg-num">Part 1</text>
            <text x="53" y="64" textAnchor="middle" className="tcf-svg-sub">{ja ? '6問 · 写真' : '6 Qs · Photo'}</text>

            <path d="M102 49h14" className="tcf-svg-arrow" />
            <rect x="120" y="20" width="136" height="58" rx="12" className="tcf-box-cue" />
            <text x="188" y="44" textAnchor="middle" className="tcf-svg-num">Part 2</text>
            <text x="188" y="64" textAnchor="middle" className="tcf-svg-sub">{ja ? '25問 · 音声のみ3択' : '25 Qs · Audio-only A-C'}</text>

            <path d="M260 49h14" className="tcf-svg-arrow" />
            <rect x="278" y="20" width="176" height="58" rx="12" className="tcf-box-brand" />
            <text x="366" y="44" textAnchor="middle" className="tcf-svg-num">Part 3</text>
            <text x="366" y="64" textAnchor="middle" className="tcf-svg-sub">{ja ? '39問 · 13会話 × 3問' : '39 Qs · 13 conversations'}</text>

            <path d="M458 49h14" className="tcf-svg-arrow" />
            <rect x="476" y="20" width="156" height="58" rx="12" className="tcf-box-soft" />
            <text x="554" y="44" textAnchor="middle" className="tcf-svg-num">Part 4</text>
            <text x="554" y="64" textAnchor="middle" className="tcf-svg-sub">{ja ? '30問 · 10説明文 × 3問' : '30 Qs · 10 short talks'}</text>

            <line x1="16" y1="104" x2="624" y2="104" className="tcf-svg-track" />
            <circle cx="16" cy="104" r="4" className="tcf-svg-dot" />
            <circle cx="624" cy="104" r="4" className="tcf-svg-dot" />
            <text x="320" y="122" textAnchor="middle" className="tcf-svg-caption">
              {ja ? '約45分連続 · 一時停止なし · 4アクセント (米・英・加・豪)' : '~45 min continuous · plays once only · 4 accents (US, UK, CA, AU)'}
            </text>
          </svg>
        </figure>
      )

    case 'photo-classify':
      return <Part1PhotoSpecimens ja={ja} />

    case 'part2-echo-vs-meaning':
      return (
        <figure className="tcf-figure" aria-label={ja ? 'Part 2 音の罠と間接応答' : 'Part 2 echo trap vs indirect reply'}>
          <svg viewBox="0 0 640 144" role="img" aria-hidden="true">
            <rect x="12" y="14" width="616" height="42" rx="12" className="tcf-box-cue" />
            <text x="28" y="40" className="tcf-svg-num">Q:</text>
            <text x="56" y="40" className="tcf-svg-body">
              <tspan className="tcf-svg-cue">Where</tspan> did they move the conference <tspan className="tcf-svg-trap">projector</tspan>?
            </text>

            <rect x="12" y="72" width="298" height="58" rx="12" className="tcf-box-trap" />
            <text x="28" y="95" className="tcf-svg-trap">{ja ? '罠: 似た音・同じ語の反復' : 'Trap: Similar sound / echo'}</text>
            <text x="28" y="116" className="tcf-svg-sub">(A) The "project" starts next Monday.</text>

            <rect x="330" y="72" width="298" height="58" rx="12" className="tcf-box-ans" />
            <text x="346" y="95" className="tcf-svg-ans">{ja ? '正解: 語が被らない自然な返答' : 'Key: Natural indirect answer'}</text>
            <text x="346" y="116" className="tcf-svg-sub">(B) Ask Kenji, he set up the room.</text>
          </svg>
        </figure>
      )

    case 'part3-preread-loop':
      return (
        <figure className="tcf-figure" aria-label={ja ? 'Part 3 先読みループ' : 'Part 3 pre-read rhythm'}>
          <svg viewBox="0 0 640 124" role="img" aria-hidden="true">
            <rect x="10" y="20" width="190" height="72" rx="14" className="tcf-box-brand" />
            <text x="26" y="45" className="tcf-svg-num">1. {ja ? '先読み (8秒)' : 'Pre-read (8s)'}</text>
            <text x="26" y="67" className="tcf-svg-sub">{ja ? '設問3つの主語と疑問詞を掴む' : 'Scan the 3 question stems'}</text>
            <text x="26" y="82" className="tcf-svg-sub">{ja ? '図表があればタイトルを見る' : 'Check graphic title if shown'}</text>

            <path d="M206 56h18" className="tcf-svg-arrow" />
            <rect x="228" y="20" width="184" height="72" rx="14" className="tcf-box-cue" />
            <text x="244" y="45" className="tcf-svg-num">2. {ja ? '会話中にマーク' : 'Mark as you hear'}</text>
            <text x="244" y="67" className="tcf-svg-sub">{ja ? 'Q1 -> Q2 -> Q3 は基本順番通り' : 'Answers land in order Q1-Q3'}</text>
            <text x="244" y="82" className="tcf-svg-sub">{ja ? '言い換えと方針変更に注目' : 'Watch pivots ("Actually...")'}</text>

            <path d="M418 56h18" className="tcf-svg-arrow" />
            <rect x="440" y="20" width="190" height="72" rx="14" className="tcf-box-ans" />
            <text x="456" y="45" className="tcf-svg-num">3. {ja ? '次のセットを先読み' : 'Jump ahead'}</text>
            <text x="456" y="67" className="tcf-svg-sub">{ja ? '設問読み上げ中に次へ視線移動' : 'Use question readout time'}</text>
            <text x="456" y="82" className="tcf-svg-sub">{ja ? 'この先行リズムが鍵' : 'Stay one step ahead'}</text>
          </svg>
        </figure>
      )

    case 'part4-three-beats':
      return (
        <figure className="tcf-figure" aria-label={ja ? 'Part 4 3つのビート構造' : 'Part 4 three-beat structure'}>
          <svg viewBox="0 0 640 120" role="img" aria-hidden="true">
            <rect x="10" y="18" width="196" height="80" rx="14" className="tcf-box-soft" />
            <text x="26" y="43" className="tcf-svg-cue">Beat 1 · Q71</text>
            <text x="26" y="64" className="tcf-svg-num">{ja ? '冒頭 (最初の2文)' : 'Opening (2 lines)'}</text>
            <text x="26" y="84" className="tcf-svg-sub">{ja ? '話者・場所・目的を確定' : 'Who, where, why calling'}</text>

            <path d="M210 58h12" className="tcf-svg-arrow" />
            <rect x="224" y="18" width="196" height="80" rx="14" className="tcf-box-trap" />
            <text x="240" y="43" className="tcf-svg-trap">Beat 2 · Q72</text>
            <text x="240" y="64" className="tcf-svg-num">{ja ? '転換 (However / But)' : 'Pivot (However)'}</text>
            <text x="240" y="84" className="tcf-svg-sub">{ja ? '問題・変更・図表照合' : 'Problem, change, or graphic'}</text>

            <path d="M424 58h12" className="tcf-svg-arrow" />
            <rect x="438" y="18" width="192" height="80" rx="14" className="tcf-box-ans" />
            <text x="454" y="43" className="tcf-svg-ans">Beat 3 · Q73</text>
            <text x="454" y="64" className="tcf-svg-num">{ja ? '締め (最後の1-2文)' : 'Closing (last line)'}</text>
            <text x="454" y="84" className="tcf-svg-sub">{ja ? '聞き手の次の行動・依頼' : 'Next action / request'}</text>
          </svg>
        </figure>
      )

    case 'reading-clock-75':
      return (
        <figure className="tcf-figure" aria-label={ja ? 'リーディング75分の配分' : '75-minute Reading pacing bar'}>
          <div className="tc-reading-budget" style={{ margin: 0 }}>
            <div className="tc-budget-seg is-p5" style={{ flex: 10 }}>
              <span>Part 5</span>
              <b>~10 min</b>
              <small>{ja ? '30問 · 1問約20秒' : '30 Qs · ~20s each'}</small>
            </div>
            <div className="tc-budget-seg is-p6" style={{ flex: 10 }}>
              <span>Part 6</span>
              <b>~10 min</b>
              <small>{ja ? '16問 · 4文書' : '16 Qs · 4 texts'}</small>
            </div>
            <div className="tc-budget-seg is-p7" style={{ flex: 55 }}>
              <span>Part 7</span>
              <b>~55 min</b>
              <small>{ja ? '54問 · 過半数の配点ゾーン' : '54 Qs · Over half the section'}</small>
            </div>
          </div>
        </figure>
      )

    case 'part5-scan-fork':
      return (
        <figure className="tcf-figure" aria-label={ja ? 'Part 5 選択肢1秒判別' : 'Part 5 1-second choice scan'}>
          <svg viewBox="0 0 640 140" role="img" aria-hidden="true">
            <rect x="195" y="10" width="250" height="38" rx="10" className="tcf-box-brand" />
            <text x="320" y="34" textAnchor="middle" className="tcf-svg-num">
              {ja ? 'まず文より先に (A)-(D) を1秒見る' : 'Glance at choices (A)-(D) first'}
            </text>
            <path d="M260 48 L165 72 M380 48 L475 72" className="tcf-svg-arrow" />

            <rect x="14" y="72" width="292" height="58" rx="12" className="tcf-box-ans" />
            <text x="30" y="95" className="tcf-svg-ans">{ja ? '同じ語幹の変形 (inform / informed ...)' : 'Same root word (take / takes / took)'}</text>
            <text x="30" y="116" className="tcf-svg-sub">{ja ? '品詞・動詞形の問題 -> 骨格だけで5-10秒即答' : 'Grammar solve -> check clause skeleton in ~10s'}</text>

            <rect x="334" y="72" width="292" height="58" rx="12" className="tcf-box-cue" />
            <text x="350" y="95" className="tcf-svg-cue">{ja ? '4つとも違う単語 (eligible / capable ...)' : 'Four different words (eligible / capable)'}</text>
            <text x="350" y="116" className="tcf-svg-sub">{ja ? '語彙・前置詞・接続詞 -> 文脈と直後の語を確認' : 'Vocab / connector -> check meaning + preposition'}</text>
          </svg>
        </figure>
      )

    case 'part5-verb-check':
      return (
        <figure className="tcf-figure" aria-label={ja ? '前置詞と接続詞の判別' : 'Preposition vs conjunction test'}>
          <svg viewBox="0 0 640 132" role="img" aria-hidden="true">
            <rect x="14" y="14" width="294" height="104" rx="14" className="tcf-box-ans" />
            <text x="30" y="40" className="tcf-svg-ans">{ja ? '空所の後ろが「名詞句のみ (動詞なし)」' : 'Noun phrase only (NO verb after blank)'}</text>
            <text x="30" y="64" className="tcf-svg-num">Despite / During / Because of</text>
            <text x="30" y="88" className="tcf-svg-sub">_____ the heavy snowfall earlier today,</text>
            <text x="30" y="106" className="tcf-svg-cue">{ja ? '-> 前置詞を選ぶ' : '-> Pick a preposition'}</text>

            <rect x="332" y="14" width="294" height="104" rx="14" className="tcf-box-cue" />
            <text x="348" y="40" className="tcf-svg-cue">{ja ? '空所の後ろに「主語 + 動詞 (S + V)」' : 'Full clause (Subject + Verb after blank)'}</text>
            <text x="348" y="64" className="tcf-svg-num">Although / While / Because</text>
            <text x="348" y="88" className="tcf-svg-sub">_____ snow fell heavily earlier today,</text>
            <text x="348" y="106" className="tcf-svg-ans">{ja ? '-> 接続詞を選ぶ' : '-> Pick a conjunction'}</text>
          </svg>
        </figure>
      )

    case 'part6-bridge':
      return (
        <figure className="tcf-figure" aria-label={ja ? 'Part 6 前後文脈ブリッジ' : 'Part 6 bidirectional sentence bridge'}>
          <svg viewBox="0 0 640 128" role="img" aria-hidden="true">
            <rect x="10" y="24" width="186" height="76" rx="12" className="tcf-box-soft" />
            <text x="24" y="48" className="tcf-svg-cue">{ja ? '直前の文' : 'Sentence before'}</text>
            <text x="24" y="70" className="tcf-svg-sub">West Garage Level 2</text>
            <text x="24" y="86" className="tcf-svg-sub">will be closed...</text>

            <path d="M200 62h16" className="tcf-svg-arrow" />
            <rect x="220" y="18" width="200" height="88" rx="14" className="tcf-box-ans" />
            <text x="320" y="44" textAnchor="middle" className="tcf-svg-ans">[132] {ja ? '挿入文' : 'Inserted line'}</text>
            <text x="320" y="68" textAnchor="middle" className="tcf-svg-num">Temporary permits</text>
            <text x="320" y="88" textAnchor="middle" className="tcf-svg-sub">{ja ? '前を受け、後ろの指示語を生む' : 'Links back + introduces noun'}</text>

            <path d="M424 62h16" className="tcf-svg-arrow" />
            <rect x="444" y="24" width="186" height="76" rx="12" className="tcf-box-cue" />
            <text x="458" y="48" className="tcf-svg-cue">{ja ? '直後の文 (決定打)' : 'Sentence after (key)'}</text>
            <text x="458" y="70" className="tcf-svg-num">Those passes</text>
            <text x="458" y="86" className="tcf-svg-sub">can be picked up...</text>
          </svg>
        </figure>
      )

    case 'part7-paraphrase':
      return (
        <figure className="tcf-figure" aria-label={ja ? 'Part 7 言い換えの仕組み' : 'Part 7 paraphrase mapping'}>
          <svg viewBox="0 0 640 124" role="img" aria-hidden="true">
            <rect x="14" y="18" width="276" height="86" rx="14" className="tcf-box-cue" />
            <text x="30" y="44" className="tcf-svg-cue">{ja ? '本文の表現' : 'In the passage'}</text>
            <text x="30" y="69" className="tcf-svg-num">"complimentary entry"</text>
            <text x="30" y="90" className="tcf-svg-sub">"I'm already by the print shop."</text>

            <path d="M298 61h44" className="tcf-svg-arrow" />
            <text x="320" y="50" textAnchor="middle" className="tcf-svg-sub">{ja ? '言い換え' : 'Paraphrase'}</text>

            <rect x="350" y="18" width="276" height="86" rx="14" className="tcf-box-ans" />
            <text x="366" y="44" className="tcf-svg-ans">{ja ? '正解選択肢の表現' : 'In the right choice'}</text>
            <text x="366" y="69" className="tcf-svg-num">"free admission"</text>
            <text x="366" y="90" className="tcf-svg-sub">"He can pick up the menus."</text>
          </svg>
        </figure>
      )

    case 'part7-cross-doc':
      return (
        <figure className="tcf-figure" aria-label={ja ? '複数文書のクロス照合' : 'Multi-passage cross-reference'}>
          <svg viewBox="0 0 640 132" role="img" aria-hidden="true">
            <rect x="10" y="18" width="186" height="92" rx="14" className="tcf-box-soft" />
            <text x="26" y="44" className="tcf-svg-cue">Doc 1 · {ja ? '料金表' : 'Rate Table'}</text>
            <text x="26" y="68" className="tcf-svg-sub">May 11-25: $240</text>
            <text x="26" y="88" className="tcf-svg-sub">May 26+: $290</text>

            <path d="M202 64h20" className="tcf-svg-arrow" />
            <rect x="226" y="18" width="188" height="92" rx="14" className="tcf-box-cue" />
            <text x="242" y="44" className="tcf-svg-cue">Doc 2 · {ja ? 'メール' : 'E-mail'}</text>
            <text x="242" y="68" className="tcf-svg-sub">Sent: May 18</text>
            <text x="242" y="88" className="tcf-svg-sub">2 seats + $30 off</text>

            <path d="M420 64h20" className="tcf-svg-arrow" />
            <rect x="444" y="18" width="186" height="92" rx="14" className="tcf-box-ans" />
            <text x="460" y="44" className="tcf-svg-ans">{ja ? '照合して確定' : 'Linked Answer'}</text>
            <text x="460" y="70" className="tcf-svg-num">$240 × 2 - $30</text>
            <text x="460" y="92" className="tcf-svg-ans">= $450</text>
          </svg>
        </figure>
      )
  }
}
