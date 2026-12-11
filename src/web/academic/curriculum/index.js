// Unified curriculum registry for Artico Academic & Research Writing (10 Parts / 32 Lessons)
// Combines Parts I-III (Lessons 01-10), Parts IV-VI (Lessons 11-21), and Parts VII-X (Lessons 22-32),
// with full backward-compatible resolution for legacy lesson IDs (01.01..06.05).

import { PARTS_1_TO_3_LESSONS } from './parts1to3.js';
import { PARTS_4_TO_6_LESSONS } from './parts4to6.js';
import { PARTS_7_TO_10_LESSONS } from './parts7to10.js';

export const ACADEMIC_PARTS = [
  {
    id: 'part-01',
    roman: 'I',
    title: 'Foundations of Academic Thinking & Writing',
    jaTitle: '学術的思考とライティングの基礎',
    summary: 'Examine the scholarly contract between writer and peer community, epistemic evidence structures (Toulmin), and disciplined authorial voice.',
    jaSummary: '査読コミュニティとの知的契約、トゥールミンモデルに基づく論証構造、そして客観性と主体性を両立する学術的ボイスを学ぶ。',
    outcome: 'Distinguish verifiable claims from informal opinion and construct defensible, reader-oriented scholarly arguments.',
    jaOutcome: '検証可能な学術的主張と私見を見分け、根拠と限定条件を備えた説得力ある論証を組み立てられる。',
  },
  {
    id: 'part-02',
    roman: 'II',
    title: 'Academic English at the Word & Sentence Level',
    jaTitle: '語彙・文レベルのアカデミック英語',
    summary: 'Master lexical precision, academic collocations, high-stakes L2 grammar, active vs. strategic passive voice, Gopen-Swan reader expectations, and hedging.',
    jaSummary: '正確な語彙選択とコロケーション、非母語研究者がつまずきやすい文法、能動態と戦略的受動態、トピック位置・ストレス位置とヘッジ表現を習得する。',
    outcome: 'Engineer sentences whose syntax aligns with human parsing expectations and calibrated epistemic strength.',
    jaOutcome: '読み手の予測構造に適合し、根拠の強さに正確に見合った明快な英文を設計できる。',
  },
  {
    id: 'part-03',
    roman: 'III',
    title: 'Paragraphs, Coherence & Complex Argumentation',
    jaTitle: '段落設計・結束性・高度な論証構築',
    summary: 'Build unified paragraphs around controlling ideas, chain given-to-new coherence cleanly, and steel-man counterarguments across complete essays.',
    jaSummary: '中心命題に基づく段落構造、既知から新規への結束連鎖、対立説を誠実に扱う反論処理と長文論証の構築力を養う。',
    outcome: 'Compose cohesive multi-paragraph arguments that anticipate objections without relying on overstuffed transition linkers.',
    jaOutcome: '過度な接続詞に頼らず論理的に流れる段落群と、反論に耐えうる一貫した論考を執筆できる。',
  },
  {
    id: 'part-04',
    roman: 'IV',
    title: 'Reading, Literature & Source Integration',
    jaTitle: '批判的精読・文献統合・引用倫理',
    summary: 'Extract testable claims from research papers, replace summary parades with concept-centric synthesis, construct collegial research gaps, and apply major citation systems accurately.',
    jaSummary: '論文からの根拠抽出、単なる要約羅列から脱却した概念中心の文献統合、先行研究への敬意あるギャップ設定、主要引用様式の正確な運用を学ぶ。',
    outcome: 'Synthesize competing studies around conceptual tensions while eliminating patchwriting and attribution errors.',
    jaOutcome: 'パッチライティングを避け、複数文献を概念軸で統合して自身の研究ギャップを明確に提示できる。',
  },
  {
    id: 'part-05',
    roman: 'V',
    title: 'Academic Genres Beyond IMRaD',
    jaTitle: 'IMRaDを超えた多様な学術文書ジャンル',
    summary: 'Adapt rhetorical moves and register across analytical essays, annotated bibliographies, lab and technical reports, proposals, conference abstracts, systematic reviews, theses, and grants.',
    jaSummary: '論考・批判的書評・注釈付き文献目録・実験報告書・研究計画書・学会要旨・系統的レビュー・学位論文・助成金申請書の各ジャンル構造を習得する。',
    outcome: 'Select and execute the exact genre architecture, evidence framing, and reader moves demanded by each academic document type.',
    jaOutcome: '文書の目的と審査者の期待に応じて、適切なジャンル構成と説得ムーブを選択・実装できる。',
  },
  {
    id: 'part-06',
    roman: 'VI',
    title: 'Writing a Research Paper (Full Manuscript Craft)',
    jaTitle: '研究論文の執筆（フル論文クラフト）',
    summary: 'Architect full research manuscripts from contribution and CARS Introductions through reproducible Methods, storyline Results, stand-alone visuals, inverted-funnel Discussions, and a complete paper walkthrough.',
    jaSummary: '単一の貢献設計と CARS 序論から、再現可能な方法、ストーリー主導の結果、自立した図表キャプション、逆漏斗型の考察、実論文全体の精読までを貫通する。',
    outcome: 'Draft a coherent, publication-ready empirical manuscript whose sections form one symmetrical evidence-to-claim arc.',
    jaOutcome: '序論から結論まで一貫した対称性を持つ、投稿水準の研究論文を自律的に構築できる。',
  },
  {
    id: 'part-07',
    roman: 'VII',
    title: 'Scientific & Technical Communication',
    jaTitle: '科学・技術コミュニケーションと定量報告',
    summary: 'Retire binary p < 0.05 dichotomania in favor of compatibility intervals and SAMPL precision, integrate visuals, punctuated equations, and causal-tier verbs, and report null results without Boutron spin.',
    jaSummary: 'p < 0.05 二分法を脱した適合区間と SAMPL 基準の定量報告、図表・数式・4段階因果動詞の統合、帰無結果の誠実な報告とスピン排除を実践する。',
    outcome: 'Communicate quantitative uncertainty, mathematical formalism, and mechanisms without overclaiming causation or distorting null findings.',
    jaOutcome: '数値的不確実性・数式・メカニズムを誇張やスピンなしに正確かつ明快に記述できる。',
  },
  {
    id: 'part-08',
    roman: 'VIII',
    title: 'Disciplinary Writing Across Seven Academic Domains',
    jaTitle: '7つの学術領域を横断する分野別ライティング',
    summary: 'Compare authentic CC BY 4.0 papers across Biology/Medicine, Physics/Chemistry, Mathematics, CS/AI, Engineering, Psychology/Social Sciences, and Humanities/Philosophy.',
    jaSummary: '生物医学・物理化学・数学・CS/AI・工学・心理学/社会科学・人文学/哲学の7領域にわたる実在 CC BY 4.0 論文を比較し、分野固有の規範を理解する。',
    outcome: 'Adapt manuscript structure, first-person voice, citation integration, and evidentiary standards cleanly to your target discipline.',
    jaOutcome: '投稿先の学術領域に応じて論文構造・人称・引用法・根拠提示の規範を自在に適合できる。',
  },
  {
    id: 'part-09',
    roman: 'IX',
    title: 'Academic Publishing, Peer Review & Responsible Scholarship',
    jaTitle: '学術出版・査読応答・研究倫理と責任あるAI',
    summary: 'Audit venues via Think. Check. Submit., manage preprints, OA licenses, and 5-move cover letters, craft Noble (2017) point-by-point rebuttals, and uphold 2024-2026 EQUATOR, ICMJE, CRediT, Helsinki, and AI standards.',
    jaSummary: '投稿誌監査・プレプリント・OAライセンス・カバーレター設計、Noble（2017）の査読応答、さらに最新の EQUATOR・ICMJE/CRediT・2024年ヘルシンキ宣言・出版社AI規程を網羅する。',
    outcome: 'Navigate submission, peer review, ethical compliance, and responsible AI governance without predatory traps, spin, or citation fabrications.',
    jaOutcome: '捕食誌回避・建設的な査読リバッタル・倫理遵守・透明なAI活用を含め、出版プロセス全体を責任をもって遂行できる。',
  },
  {
    id: 'part-10',
    roman: 'X',
    title: 'The Writing Process, Iterative Revision & Scholarly Craft',
    jaTitle: '執筆プロセス・反復推敲・長期的な研究者クラフト',
    summary: 'Apply cognitive writing science and figure-led drafting, execute the Iterative 4-Pass Revision Protocol, cultivate authentic personal voice, and govern multi-author workflows across Word, LaTeX, and Quarto.',
    jaSummary: '認知ライティング研究と図表先行ドラフティング、4パス反復推敲プロトコル、独自の学術的ボイスの育成、そして Word・LaTeX・Quarto を用いた多著者運用を統合する。',
    outcome: 'Sustain a repeatable drafting, 4-pass revision, and reproducible-authoring system across articles, theses, and collaborative teams.',
    jaOutcome: '論文・学位論文・共著プロジェクトを通じて再現可能で質の高い執筆・推敲・ツール運用体制を確立できる。',
  },
];

export const ACADEMIC_LESSONS = [
  ...PARTS_1_TO_3_LESSONS,
  ...PARTS_4_TO_6_LESSONS,
  ...PARTS_7_TO_10_LESSONS,
];

const LESSON_BY_ID = new Map(ACADEMIC_LESSONS.map((lesson) => [lesson.id, lesson]));
const PART_BY_ID = new Map(ACADEMIC_PARTS.map((part) => [part.id, part]));

const LEGACY_MAP_ENTRIES = [];
for (const lesson of ACADEMIC_LESSONS) {
  if (Array.isArray(lesson.legacyIds)) {
    for (const legacyId of lesson.legacyIds) {
      LEGACY_MAP_ENTRIES.push([legacyId, lesson.id]);
    }
  }
}

export const LEGACY_TO_CURRENT_LESSON_ID = Object.freeze(Object.fromEntries(LEGACY_MAP_ENTRIES));

export function resolveLegacyLessonId(id) {
  if (typeof id !== 'string') return null;
  const normalized = id.trim();
  if (!normalized) return null;
  if (LESSON_BY_ID.has(normalized)) return normalized;
  if (Object.prototype.hasOwnProperty.call(LEGACY_TO_CURRENT_LESSON_ID, normalized)) {
    return LEGACY_TO_CURRENT_LESSON_ID[normalized];
  }
  return null;
}

export function getAcademicLesson(id) {
  const resolvedId = resolveLegacyLessonId(id);
  if (!resolvedId) return null;
  return LESSON_BY_ID.get(resolvedId) || null;
}

export function getAcademicPart(partId) {
  if (typeof partId !== 'string') return null;
  return PART_BY_ID.get(partId.trim()) || null;
}

export function getPartLessons(partId) {
  if (typeof partId !== 'string') return [];
  const normalized = partId.trim();
  return ACADEMIC_LESSONS.filter((lesson) => lesson.partId === normalized);
}
