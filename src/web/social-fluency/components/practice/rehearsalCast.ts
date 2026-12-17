import type { ConversationCardBlock } from '../../types/course';
import { resolveText } from '../../lib/i18n';
import type { RocketboxGender } from '../study/stage3d/rocketboxRuntime';

/**
 * Curated Microsoft Rocketbox (`lod=full`, 175 blendshapes, MIT) cast following
 * Kavi's exact filter & favorite selections:
 * - Everyday Females (excluding 06, 10, 16): Female_Adult_11, 12, 13, 15, 01
 * - Everyday Males (excluding 15, 19, 21): Male_Adult_04, 02, 12, 16, 20
 * - Profession-specific: Business_Male_02 (Neighbor / Manager / Office), Chef_Female_01 (Café/Barista)
 */
export type ClassmateId =
  | 'Female_Adult_11'
  | 'Female_Adult_15'
  | 'Female_Adult_12'
  | 'Female_Adult_13'
  | 'Female_Adult_01'
  | 'Chef_Female_01'
  | 'Male_Adult_04'
  | 'Male_Adult_02'
  | 'Male_Adult_12'
  | 'Male_Adult_16'
  | 'Male_Adult_20'
  | 'Business_Male_02';

export type ClassmateGender = RocketboxGender;
export type ClassroomMood = 'home' | 'cafe' | 'office' | 'transit' | 'dining' | 'clinic';

export interface ClassmateMeta {
  id: ClassmateId;
  name: string;
  gender: ClassmateGender;
  modelFile: string;
}

export const CLASSMATES: Record<ClassmateId, ClassmateMeta> = {
  Female_Adult_11: { id: 'Female_Adult_11', name: 'Sakura', gender: 'female', modelFile: 'models/rocketbox/Female_Adult_11.full.glb' },
  Female_Adult_15: { id: 'Female_Adult_15', name: 'Emma', gender: 'female', modelFile: 'models/rocketbox/Female_Adult_15.full.glb' },
  Female_Adult_12: { id: 'Female_Adult_12', name: 'Maya', gender: 'female', modelFile: 'models/rocketbox/Female_Adult_12.full.glb' },
  Female_Adult_13: { id: 'Female_Adult_13', name: 'Hannah', gender: 'female', modelFile: 'models/rocketbox/Female_Adult_13.full.glb' },
  Female_Adult_01: { id: 'Female_Adult_01', name: 'Sara', gender: 'female', modelFile: 'models/rocketbox/Female_Adult_01.full.glb' },
  Chef_Female_01: { id: 'Chef_Female_01', name: 'Barista', gender: 'female', modelFile: 'models/rocketbox/Chef_Female_01.full.glb' },
  Male_Adult_04: { id: 'Male_Adult_04', name: 'Kenji', gender: 'male', modelFile: 'models/rocketbox/Male_Adult_04.full.glb' },
  Male_Adult_02: { id: 'Male_Adult_02', name: 'Sam', gender: 'male', modelFile: 'models/rocketbox/Male_Adult_02.full.glb' },
  Male_Adult_12: { id: 'Male_Adult_12', name: 'Jake', gender: 'male', modelFile: 'models/rocketbox/Male_Adult_12.full.glb' },
  Male_Adult_16: { id: 'Male_Adult_16', name: 'Ben', gender: 'male', modelFile: 'models/rocketbox/Male_Adult_16.full.glb' },
  Male_Adult_20: { id: 'Male_Adult_20', name: 'Alex', gender: 'male', modelFile: 'models/rocketbox/Male_Adult_20.full.glb' },
  Business_Male_02: { id: 'Business_Male_02', name: 'Neighbor', gender: 'male', modelFile: 'models/rocketbox/Business_Male_02.full.glb' },
};

const FEMALE_FALLBACK_ORDER: ClassmateId[] = [
  'Female_Adult_15',
  'Female_Adult_11',
  'Female_Adult_12',
  'Female_Adult_13',
  'Female_Adult_01',
];

const MALE_FALLBACK_ORDER: ClassmateId[] = [
  'Male_Adult_04',
  'Male_Adult_02',
  'Male_Adult_12',
  'Male_Adult_16',
  'Male_Adult_20',
];

/**
 * Authoritative speaker-to-Rocketbox table synced 1:1 with Artico's v28 Gemini-TTS
 * cast gender manifest across all 145 chapters so visual classmate gender ALWAYS matches
 * the spoken voice, plus profession-matched casting where appropriate.
 */
const SPEAKER_CLASSMATE_MAP: Record<string, ClassmateId> = {
  // Everyday Females (Kavi's preferred cast)
  sakura: 'Female_Adult_11',
  momo: 'Female_Adult_11',
  mei: 'Female_Adult_11',
  emma: 'Female_Adult_15',
  jisoo: 'Female_Adult_12',
  asha: 'Female_Adult_12',
  maya: 'Female_Adult_12',
  hannah: 'Female_Adult_13',
  sabina: 'Female_Adult_13',
  jordan: 'Female_Adult_01',
  sara: 'Female_Adult_01',
  doctor: 'Female_Adult_15',
  nurse: 'Female_Adult_13',
  pharmacist: 'Female_Adult_11',
  'pharmacy tech': 'Female_Adult_12',
  therapist: 'Female_Adult_15',
  'clinic desk': 'Female_Adult_01',
  scheduler: 'Female_Adult_01',

  // Business / Suited / Formal Male Roles -> Business_Male_02 (Kavi's pick for Neighbor!)
  neighbor: 'Business_Male_02',
  manager: 'Business_Male_02',
  interviewer: 'Business_Male_02',
  recruiter: 'Business_Male_02',
  advisor: 'Business_Male_02',
  banker: 'Business_Male_02',
  client: 'Business_Male_02',
  'client lead': 'Business_Male_02',
  'product lead': 'Business_Male_02',
  professor: 'Business_Male_02',
  'prof. kim': 'Business_Male_02',
  'prof. ortiz': 'Business_Male_02',
  panelist: 'Business_Male_02',
  lead: 'Business_Male_02',
  'alex rivera (leasing office)': 'Business_Male_02',

  // Everyday Males (Kavi's top picks: 04, 02, 12, 16, 20)
  kenji: 'Male_Adult_04',
  minho: 'Male_Adult_04',
  wei: 'Male_Adult_04',
  raju: 'Male_Adult_04',
  rohan: 'Male_Adult_04',
  sam: 'Male_Adult_02',
  'ta sam': 'Male_Adult_02',
  jake: 'Male_Adult_12',
  david: 'Male_Adult_12',
  ben: 'Male_Adult_16',
  leo: 'Male_Adult_16',
  alex: 'Male_Adult_20',
  agent: 'Male_Adult_02',
  associate: 'Male_Adult_16',
  attendant: 'Male_Adult_12',
  barber: 'Male_Adult_12',
  barista: 'Male_Adult_04',
  bartender: 'Male_Adult_12',
  cashier: 'Male_Adult_16',
  clerk: 'Male_Adult_02',
  commuter: 'Male_Adult_20',
  coordinator: 'Male_Adult_02',
  'counter staff': 'Male_Adult_16',
  'crew member': 'Male_Adult_12',
  customer: 'Male_Adult_20',
  'dmv clerk': 'Male_Adult_02',
  deli: 'Male_Adult_16',
  'deli clerk': 'Male_Adult_16',
  dispatch: 'Male_Adult_20',
  dispatcher: 'Male_Adult_20',
  driver: 'Male_Adult_12',
  'front desk': 'Male_Adult_02',
  'gate agent': 'Male_Adult_02',
  gymgoer: 'Male_Adult_16',
  host: 'Male_Adult_04',
  moviegoer: 'Male_Adult_16',
  office: 'Business_Male_02',
  officer: 'Male_Adult_20',
  passerby: 'Male_Adult_12',
  proctor: 'Business_Male_02',
  receptionist: 'Male_Adult_02',
  rider: 'Male_Adult_16',
  seller: 'Male_Adult_20',
  server: 'Male_Adult_04',
  shopper: 'Male_Adult_16',
  specialist: 'Business_Male_02',
  stylist: 'Male_Adult_04',
  support: 'Male_Adult_02',
  'support rep': 'Male_Adult_02',
  ta: 'Male_Adult_04',
  teammate: 'Male_Adult_04',
  tech: 'Male_Adult_12',
  vendor: 'Male_Adult_20',
};

function normSpeaker(who: string): string {
  return who.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function baseClassmateForSpeaker(who: string): ClassmateId {
  const key = normSpeaker(who);
  if (SPEAKER_CLASSMATE_MAP[key]) return SPEAKER_CLASSMATE_MAP[key]!;
  for (const [k, cid] of Object.entries(SPEAKER_CLASSMATE_MAP)) {
    if (key.startsWith(`${k} `) || key.includes(`(${k})`)) return cid;
  }
  return 'Male_Adult_04';
}

/**
 * Assign a distinct, strictly gender-matched Rocketbox `full` classmate to every
 * unique speaker in a conversation scene so switching roles never reuses the exact
 * same visual twin within a 2-person pair.
 */
export function assignSceneClassmates(scene: ConversationCardBlock): Record<string, ClassmateId> {
  const result: Record<string, ClassmateId> = {};
  const used = new Set<ClassmateId>();
  const seenSpeakers: string[] = [];

  for (const turn of scene.turns) {
    if (!seenSpeakers.includes(turn.who)) seenSpeakers.push(turn.who);
  }

  for (const who of seenSpeakers) {
    let pick = baseClassmateForSpeaker(who);
    if (used.has(pick)) {
      const gender = CLASSMATES[pick].gender;
      const pool = gender === 'female' ? FEMALE_FALLBACK_ORDER : MALE_FALLBACK_ORDER;
      const alt = pool.find((id) => !used.has(id));
      if (alt) pick = alt;
    }
    used.add(pick);
    result[who] = pick;
  }
  return result;
}

export function detectClassroomMood(scene: ConversationCardBlock): ClassroomMood {
  const hay = `${resolveText(scene.title, 'en')} ${scene.setting ? resolveText(scene.setting, 'en') : ''}`.toLowerCase();
  if (/\b(caf[eé]|coffee|barista|latte|bakery|pastry|tea shop)\b/.test(hay)) return 'cafe';
  if (/\b(office|meeting|work|desk|team|colleague|boss|manager|interview|standup|client|presentation|project)\b/.test(hay)) return 'office';
  if (/\b(restaurant|dinner|lunch|server|waiter|menu|bistro|bar|deli|table|brunch)\b/.test(hay)) return 'dining';
  if (/\b(clinic|doctor|nurse|pharmacy|pharmacist|hospital|dentist|therapist|appointment|symptom)\b/.test(hay)) return 'clinic';
  if (/\b(airport|train|station|bus|subway|flight|gate|hotel|taxi|commut|street|park|store|shop|grocery|market)\b/.test(hay)) return 'transit';
  return 'home';
}
