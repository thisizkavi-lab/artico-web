import type { VoiceGender } from './voicePreference';

type SwapPair = readonly [from: string, to: string];

/**
 * Zero-leak voice-conditional name/pronoun adaptation rules for Study & Practice
 * phrases across Social Fluency (all 145 chapters).
 *
 * When a phrase pill's speaker voice (`female` vs `male`) conflicts with a
 * hardcoded gendered self-name (or a partner line directly paired with that
 * self-name in the same cluster), we swap the name tokens consistently across
 * English (`en`), `spokenText`, and localized translations (`ja`/`ne`/`zh`/`ko`),
 * matching the corresponding `__female` / `__male` studio Gemini TTS recording.
 */
const MAYA_TO_LEO: readonly SwapPair[] = [
  ['Maya', 'Leo'],
  ['マヤ', 'レオ'],
  ['माया', 'लियो'],
  ['玛雅', '里奥'],
  ['마야', '레오'],
];

const LEO_TO_MAYA: readonly SwapPair[] = [
  ['Leo', 'Maya'],
  ['レオ', 'マヤ'],
  ['लियो', 'माया'],
  ['里奥', '玛雅'],
  ['레오', '마야'],
];

const SWAP_MAYA_LEO: readonly SwapPair[] = [
  ['Maya', 'Leo'],
  ['Leo', 'Maya'],
  ['マヤ', 'レオ'],
  ['レオ', 'マヤ'],
  ['माया', 'लियो'],
  ['लियो', 'माया'],
  ['玛雅', '里奥'],
  ['里奥', '玛雅'],
  ['마야', '레오'],
  ['레오', '마야'],
];

const DAN_TO_KATE: readonly SwapPair[] = [
  ['Dan', 'Kate'],
  ['ダン', 'ケイト'],
  ['ड्यान', 'केट'],
  ['댄', '케이트'],
];

const RAJU_TO_SAKURA: readonly SwapPair[] = [
  ['RAH-joo', 'SAH-koo-rah'],
  ['RAH joo', 'SAH koo rah'],
  ['ラージュー', 'サクラ'],
  ['ラー・ジュー', 'サ・ク・ラ'],
  ['ラ・ジュ', 'サ・ク・ラ'],
  ['रा-जु', 'सा-कु-रा'],
  ['राजु', 'साकुरा'],
  ['라-주', '사-쿠-라'],
  ['라주', '사쿠라'],
];

const LEO_TO_HANNAH: readonly SwapPair[] = [
  ['Leo', 'Hannah'],
  ['レオ', 'ハンナ'],
  ['लियो', 'ह्याना'],
  ['레오', '해나'],
];

const MAYA_TO_DAN: readonly SwapPair[] = [
  ['Maya', 'Dan'],
  ['マヤ', 'ダン'],
  ['माया', 'ड्यान'],
  ['마야', '댄'],
];

const BEN_TO_CLAIRE: readonly SwapPair[] = [
  ['Ben', 'Claire'],
  ['ベン', 'クレア'],
  ['बेन', 'क्लेयर'],
  ['벤', '클레어'],
];

const MAYA_TO_NOAH_SPELLED: readonly SwapPair[] = [
  ['M-A-Y-A', 'N-O-A-H'],
  ['M A Y A', 'N O A H'],
  ['Maya', 'Noah'],
  ['マヤ', 'ノア'],
  ['माया', 'नोआ'],
  ['마야', '노아'],
];

const LEO_TO_EMMA: readonly SwapPair[] = [
  ['Leo', 'Emma'],
  ['レオ', 'エマ'],
  ['लियो', 'एमा'],
  ['레오', '에마'],
];

const MEI_TO_LEO: readonly SwapPair[] = [
  ['Mei', 'Leo'],
  ['メイ', 'レオ'],
  ['मेइ', 'लियो'],
  ['메이', '레오'],
];

const JIHOON_LEO_TO_JIYEON_MAYA: readonly SwapPair[] = [
  ['Jihoon', 'Jiyeon'],
  ['ジフン', 'ジヨン'],
  ['जिहुन', 'जियोन'],
  ['지훈', '지연'],
  ...LEO_TO_MAYA,
];

const DAVID_TO_CLAIRE: readonly SwapPair[] = [
  ['Mr.', 'Ms.'],
  ['Mister', 'Ms.'],
  ['ミスター', 'ミズ'],
  ['David', 'Claire'],
  ['デビッド', 'クレア'],
  ['デイビッド', 'クレア'],
  ['डेभिड', 'क्लेयर'],
  ['데이비드', '클레어'],
];

const NADIA_TO_LEO: readonly SwapPair[] = [
  ['Nadia', 'Leo'],
  ['ナディア', 'レオ'],
  ['नादिया', 'लियो'],
  ['나디아', '레오'],
];

const VOICE_SWAP_RULES: Record<string, Partial<Record<VoiceGender, readonly SwapPair[]>>> = {
  // Lesson 02 · Introductions
  'l2-st-1': { male: MAYA_TO_LEO },
  'l2-st-2': { male: MAYA_TO_LEO },
  'l2-st-3': { female: LEO_TO_MAYA },
  'l2-st-4': { female: SWAP_MAYA_LEO },
  'l2-st-7': { female: LEO_TO_MAYA },
  'l2-st-8': { female: DAN_TO_KATE },
  'l2-st-9b': { female: RAJU_TO_SAKURA },
  'l2-st-12': { female: LEO_TO_HANNAH },
  'l2-st-13': { male: MAYA_TO_DAN },
  // Lesson 23 · Neighbors
  'l23-r-2': { male: MAYA_TO_LEO },
  // Lesson 36 · Gym & Classes
  'l36-st-4': { female: LEO_TO_MAYA },
  'l36-st-4-chunk2': { female: LEO_TO_MAYA },
  // Lesson 40 · Parties
  'l40-r-2': { female: BEN_TO_CLAIRE },
  // Lesson 42 · Coffee Shops
  'l42-r-9': { male: MAYA_TO_NOAH_SPELLED },
  'l42-r-10': { female: LEO_TO_EMMA },
  'l42-p-8': { male: MAYA_TO_LEO },
  // Lesson 43 · Ordering & Pickup
  'l43-vp-15': { female: LEO_TO_MAYA },
  'l43-vp-15-example': { female: LEO_TO_MAYA },
  'l43-r-7': { female: LEO_TO_MAYA },
  'l43-r-8': { female: LEO_TO_MAYA },
  // Lesson 65 · Car Rentals
  'l65-p-6': { male: MEI_TO_LEO },
  // Lesson 68 · Pharmacy
  'l68-r-7': { male: MAYA_TO_LEO },
  // Lesson 72 · Onboarding & Paperwork
  'l72-p-9': { female: JIHOON_LEO_TO_JIYEON_MAYA },
  'l72-r-13a': { male: LEO_TO_MAYA },
  // Lesson 73 · Phone Calls
  'l73-r-4': { female: LEO_TO_MAYA },
  'l73-p-6': { female: MAYA_TO_LEO },
  'l73-r-13': { male: MAYA_TO_LEO },
  'l73-p-9': { female: MAYA_TO_LEO },
  'l73-r-21': { female: LEO_TO_MAYA },
  // Lesson 74 · Emails
  'l74-p-1': { female: LEO_TO_MAYA },
  'l74-r-1': { male: LEO_TO_MAYA },
  'l74-r-2': { male: LEO_TO_MAYA },
  'l74-p-5': { male: LEO_TO_MAYA },
  'l74-p-5-chunk1': { male: LEO_TO_MAYA },
  'l74-r-8': { male: MAYA_TO_LEO },
  // Lesson 87 · Starting a New Job
  'l87-p-1': { female: MEI_TO_LEO },
  'l87-r-1': { male: MEI_TO_LEO },
  // Lesson 141 · Formality & Register
  'l141-p-8': { female: DAVID_TO_CLAIRE },
  'l141-p-9': { male: NADIA_TO_LEO },
  'l141-r-9': { male: DAVID_TO_CLAIRE },
  'l141-r-10': { female: NADIA_TO_LEO },
};

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function applySwapPairs(text: string, pairs: readonly SwapPair[]): string {
  if (!text || pairs.length === 0) return text;
  const sorted = [...pairs].sort((a, b) => b[0].length - a[0].length);
  const map = new Map<string, string>(sorted);
  const pattern = new RegExp(sorted.map(([from]) => escapeRegExp(from)).join('|'), 'g');
  return text.replace(pattern, (match) => map.get(match) ?? match);
}

/**
 * Returns the voice-adapted string for a line ID and speaker voice gender.
 * Safe to call on English text, `spokenText`, or any localized translation.
 */
export function adaptTextForVoice(
  lineId: string | undefined,
  voiceGender: VoiceGender,
  text: string
): string {
  if (!lineId || !text) return text;
  const cleanId = lineId.replace(/^practice-/, '');
  const pairs = VOICE_SWAP_RULES[cleanId]?.[voiceGender];
  if (!pairs) return text;
  return applySwapPairs(text, pairs);
}
