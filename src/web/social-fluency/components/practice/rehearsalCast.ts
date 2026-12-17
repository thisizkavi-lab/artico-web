import type { ConversationCardBlock } from '../../types/course';
import { resolveText } from '../../lib/i18n';

export type ClassmateId = 'hana' | 'clara' | 'ken' | 'liam';
export type ClassmateGender = 'female' | 'male';

export type ClassroomMood = 'home' | 'cafe' | 'office' | 'transit' | 'dining' | 'clinic';

export interface ClassmateMeta {
  id: ClassmateId;
  name: string;
  gender: ClassmateGender;
  modelFile: string;
}

export const CLASSMATES: Record<ClassmateId, ClassmateMeta> = {
  hana: { id: 'hana', name: 'Hana', gender: 'female', modelFile: 'models/rehearsal/hana.glb' },
  clara: { id: 'clara', name: 'Clara', gender: 'female', modelFile: 'models/rehearsal/clara.glb' },
  ken: { id: 'ken', name: 'Ken', gender: 'male', modelFile: 'models/rehearsal/ken.glb' },
  liam: { id: 'liam', name: 'Liam', gender: 'male', modelFile: 'models/rehearsal/liam.glb' },
};

/**
 * Authoritative speaker-to-classmate table synced 1:1 with Artico's v28 Gemini-TTS
 * cast gender manifest (`06_COMPLETE_SCENE_BY_SCENE_CHARACTER_GENDER_AND_VOICE_CAST.json`)
 * across all 145 chapters so visual classmate gender ALWAYS matches the spoken voice.
 */
const SPEAKER_CLASSMATE_MAP: Record<string, ClassmateId> = {
  // East Asian Female -> Hana
  sakura: 'hana',
  jisoo: 'hana',
  momo: 'hana',
  mei: 'hana',
  asha: 'hana',
  maya: 'hana',
  sabina: 'hana',

  // Caucasian / Secondary Female -> Clara
  emma: 'clara',
  hannah: 'clara',
  jordan: 'clara',
  sara: 'clara',
  doctor: 'clara',
  nurse: 'clara',
  pharmacist: 'clara',
  'pharmacy tech': 'clara',
  therapist: 'clara',
  'clinic desk': 'clara',
  scheduler: 'clara',

  // East Asian Male -> Ken
  kenji: 'ken',
  minho: 'ken',
  wei: 'ken',
  raju: 'ken',
  rohan: 'ken',
  david: 'ken',
  leo: 'ken',
  'prof. kim': 'ken',

  // Caucasian / Secondary Male -> Liam
  neighbor: 'liam',
  sam: 'liam',
  'ta sam': 'liam',
  jake: 'liam',
  ben: 'liam',
  alex: 'liam',
  'alex rivera (leasing office)': 'liam',
  advisor: 'liam',
  agent: 'liam',
  associate: 'liam',
  attendant: 'liam',
  banker: 'liam',
  barber: 'liam',
  barista: 'liam',
  bartender: 'liam',
  cashier: 'liam',
  clerk: 'liam',
  client: 'liam',
  'client lead': 'liam',
  commuter: 'liam',
  coordinator: 'liam',
  'counter staff': 'liam',
  'crew member': 'liam',
  customer: 'liam',
  'dmv clerk': 'liam',
  deli: 'liam',
  'deli clerk': 'liam',
  dispatch: 'liam',
  dispatcher: 'liam',
  driver: 'liam',
  'front desk': 'liam',
  'gate agent': 'liam',
  gymgoer: 'liam',
  host: 'liam',
  interviewer: 'liam',
  lead: 'liam',
  'lobby desk': 'liam',
  manager: 'liam',
  moviegoer: 'liam',
  office: 'liam',
  officer: 'liam',
  panelist: 'liam',
  passerby: 'liam',
  proctor: 'liam',
  'product lead': 'liam',
  'prof. ortiz': 'liam',
  professor: 'liam',
  receptionist: 'liam',
  recruiter: 'liam',
  rider: 'liam',
  seller: 'liam',
  server: 'liam',
  shopper: 'liam',
  specialist: 'liam',
  stylist: 'liam',
  support: 'liam',
  'support rep': 'liam',
  ta: 'liam',
  teammate: 'liam',
  tech: 'liam',
  vendor: 'liam',
};

function normSpeaker(who: string): string {
  return who.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function baseClassmateForSpeaker(who: string): ClassmateId {
  const key = normSpeaker(who);
  if (SPEAKER_CLASSMATE_MAP[key]) return SPEAKER_CLASSMATE_MAP[key]!;
  // Prefix check (e.g. "Sakura (phone)" or "Dr. Maya")
  for (const [k, cid] of Object.entries(SPEAKER_CLASSMATE_MAP)) {
    if (key.startsWith(`${k} `) || key.includes(`(${k})`)) return cid;
  }
  return 'liam';
}

function sameGenderAlternate(id: ClassmateId): ClassmateId {
  if (id === 'hana') return 'clara';
  if (id === 'clara') return 'hana';
  if (id === 'ken') return 'liam';
  return 'ken';
}

/**
 * Assign a distinct, strictly gender-matched 3D classmate (`hana`, `clara`, `ken`, `liam`)
 * to every unique speaker in a conversation scene so switching roles never reuses the
 * exact same visual twin within a 2-person pair!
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
      const alt = sameGenderAlternate(pick);
      if (!used.has(alt)) pick = alt;
    }
    used.add(pick);
    result[who] = pick;
  }
  return result;
}

/**
 * Pick a subtle contextual language-classroom desk prop & lighting warmth cue
 * derived from the dialogue's title/setting while keeping the shared sunlit
 * rehearsal classroom studio cohesive across all 145 chapters.
 */
export function detectClassroomMood(scene: ConversationCardBlock): ClassroomMood {
  const hay = `${resolveText(scene.title, 'en')} ${scene.setting ? resolveText(scene.setting, 'en') : ''}`.toLowerCase();
  if (/\b(caf[eé]|coffee|barista|latte|bakery|pastry|tea shop)\b/.test(hay)) return 'cafe';
  if (/\b(office|meeting|work|desk|team|colleague|boss|manager|interview|standup|client|presentation|project)\b/.test(hay)) return 'office';
  if (/\b(restaurant|dinner|lunch|server|waiter|menu|bistro|bar|deli|table|brunch)\b/.test(hay)) return 'dining';
  if (/\b(clinic|doctor|nurse|pharmacy|pharmacist|hospital|dentist|therapist|appointment|symptom)\b/.test(hay)) return 'clinic';
  if (/\b(airport|train|station|bus|subway|flight|gate|hotel|taxi|commut|street|park|store|shop|grocery|market)\b/.test(hay)) return 'transit';
  return 'home';
}
