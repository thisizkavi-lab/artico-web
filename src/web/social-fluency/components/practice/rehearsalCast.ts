import type { ConversationCardBlock } from '../../types/course';
import { resolveText } from '../../lib/i18n';
import type { RocketboxGender } from '../study/stage3d/rocketboxRuntime';
import { remoteSceneMedium } from '../study/stage3d/sceneMedium';

/**
 * Curated 25-avatar Microsoft Rocketbox (`lod=full`, 175 blendshapes, MIT) cast
 * following Kavi's exact rules across all 145 Social Fluency chapters:
 * - Everyday Females (excluding 06, 10, 16): Female_Adult_01, 02, 05, 07, 08, 11, 12, 13, 15
 * - Profession Females: Medical_Female_01 (Nurse/Clinic), Medical_Female_02 (Doctor/Pharmacist/Therapist)
 * - Everyday Males (excluding 15, 19, 21; favorites 04, 02, 12, 16, 20):
 *   Male_Adult_02, 04, 06, 07, 08, 10, 12, 14, 16, 20
 * - Profession Males: Business_Male_01, 02, 03 (Neighbor/Manager/Professor/Agent/Desk), Police_Male_01 (Officer)
 */
export type ClassmateId =
  | 'Female_Adult_01'
  | 'Female_Adult_02'
  | 'Female_Adult_05'
  | 'Female_Adult_07'
  | 'Female_Adult_08'
  | 'Female_Adult_11'
  | 'Female_Adult_12'
  | 'Female_Adult_13'
  | 'Female_Adult_15'
  | 'Medical_Female_01'
  | 'Medical_Female_02'
  | 'Male_Adult_02'
  | 'Male_Adult_04'
  | 'Male_Adult_06'
  | 'Male_Adult_07'
  | 'Male_Adult_08'
  | 'Male_Adult_10'
  | 'Male_Adult_12'
  | 'Male_Adult_14'
  | 'Male_Adult_16'
  | 'Male_Adult_20'
  | 'Business_Male_01'
  | 'Business_Male_02'
  | 'Business_Male_03'
  | 'Police_Male_01';

export type ClassmateGender = RocketboxGender;

export type ClassroomMood =
  | 'home'
  | 'cafe'
  | 'office'
  | 'transit'
  | 'dining'
  | 'clinic'
  | 'campus'
  | 'remote';

export type TurnTone =
  | 'greeting'
  | 'farewell'
  | 'apology'
  | 'empathy'
  | 'enthusiastic'
  | 'hesitant'
  | 'question'
  | 'neutral';

export interface ClassmateMeta {
  id: ClassmateId;
  name: string;
  gender: ClassmateGender;
  modelFile: string;
}

export const CLASSMATES: Record<ClassmateId, ClassmateMeta> = {
  // Everyday & Recurring Female Cast (every recurring friend has a distinct face!)
  Female_Adult_11: { id: 'Female_Adult_11', name: 'Sakura', gender: 'female', modelFile: 'models/rocketbox/Female_Adult_11.full.glb' },
  Female_Adult_15: { id: 'Female_Adult_15', name: 'Emma', gender: 'female', modelFile: 'models/rocketbox/Female_Adult_15.full.glb' },
  Female_Adult_12: { id: 'Female_Adult_12', name: 'Jisoo', gender: 'female', modelFile: 'models/rocketbox/Female_Adult_12.full.glb' },
  Female_Adult_13: { id: 'Female_Adult_13', name: 'Hannah', gender: 'female', modelFile: 'models/rocketbox/Female_Adult_13.full.glb' },
  Female_Adult_05: { id: 'Female_Adult_05', name: 'Asha', gender: 'female', modelFile: 'models/rocketbox/Female_Adult_05.full.glb' },
  Female_Adult_02: { id: 'Female_Adult_02', name: 'Mei', gender: 'female', modelFile: 'models/rocketbox/Female_Adult_02.full.glb' },
  Female_Adult_07: { id: 'Female_Adult_07', name: 'Sabina', gender: 'female', modelFile: 'models/rocketbox/Female_Adult_07.full.glb' },
  Female_Adult_08: { id: 'Female_Adult_08', name: 'Momo', gender: 'female', modelFile: 'models/rocketbox/Female_Adult_08.full.glb' },
  Female_Adult_01: { id: 'Female_Adult_01', name: 'Sara', gender: 'female', modelFile: 'models/rocketbox/Female_Adult_01.full.glb' },
  // Profession Female Cast (Medical / Clinic)
  Medical_Female_02: { id: 'Medical_Female_02', name: 'Doctor', gender: 'female', modelFile: 'models/rocketbox/Medical_Female_02.full.glb' },
  Medical_Female_01: { id: 'Medical_Female_01', name: 'Nurse', gender: 'female', modelFile: 'models/rocketbox/Medical_Female_01.full.glb' },

  // Everyday & Recurring Male Cast (Kavi's favorites 04, 02, 12, 16, 20 + distinct recurring cast)
  Male_Adult_04: { id: 'Male_Adult_04', name: 'Kenji', gender: 'male', modelFile: 'models/rocketbox/Male_Adult_04.full.glb' },
  Male_Adult_02: { id: 'Male_Adult_02', name: 'Sam', gender: 'male', modelFile: 'models/rocketbox/Male_Adult_02.full.glb' },
  Male_Adult_12: { id: 'Male_Adult_12', name: 'Jake', gender: 'male', modelFile: 'models/rocketbox/Male_Adult_12.full.glb' },
  Male_Adult_16: { id: 'Male_Adult_16', name: 'Ben', gender: 'male', modelFile: 'models/rocketbox/Male_Adult_16.full.glb' },
  Male_Adult_20: { id: 'Male_Adult_20', name: 'Alex', gender: 'male', modelFile: 'models/rocketbox/Male_Adult_20.full.glb' },
  Male_Adult_08: { id: 'Male_Adult_08', name: 'Wei', gender: 'male', modelFile: 'models/rocketbox/Male_Adult_08.full.glb' },
  Male_Adult_07: { id: 'Male_Adult_07', name: 'Minho', gender: 'male', modelFile: 'models/rocketbox/Male_Adult_07.full.glb' },
  Male_Adult_14: { id: 'Male_Adult_14', name: 'Rohan', gender: 'male', modelFile: 'models/rocketbox/Male_Adult_14.full.glb' },
  Male_Adult_10: { id: 'Male_Adult_10', name: 'Raju', gender: 'male', modelFile: 'models/rocketbox/Male_Adult_10.full.glb' },
  Male_Adult_06: { id: 'Male_Adult_06', name: 'Leo', gender: 'male', modelFile: 'models/rocketbox/Male_Adult_06.full.glb' },
  // Profession Male Cast (Business / Senior / Desk / Officer)
  Business_Male_02: { id: 'Business_Male_02', name: 'Neighbor', gender: 'male', modelFile: 'models/rocketbox/Business_Male_02.full.glb' },
  Business_Male_01: { id: 'Business_Male_01', name: 'Agent', gender: 'male', modelFile: 'models/rocketbox/Business_Male_01.full.glb' },
  Business_Male_03: { id: 'Business_Male_03', name: 'Support', gender: 'male', modelFile: 'models/rocketbox/Business_Male_03.full.glb' },
  Police_Male_01: { id: 'Police_Male_01', name: 'Officer', gender: 'male', modelFile: 'models/rocketbox/Police_Male_01.full.glb' },
};

const FEMALE_FALLBACK_ORDER: ClassmateId[] = [
  'Female_Adult_15',
  'Female_Adult_11',
  'Female_Adult_12',
  'Female_Adult_13',
  'Female_Adult_05',
  'Female_Adult_02',
  'Female_Adult_07',
  'Female_Adult_08',
  'Female_Adult_01',
];

const MALE_FALLBACK_ORDER: ClassmateId[] = [
  'Male_Adult_04',
  'Male_Adult_02',
  'Male_Adult_12',
  'Male_Adult_16',
  'Male_Adult_20',
  'Male_Adult_08',
  'Male_Adult_07',
  'Male_Adult_14',
  'Male_Adult_10',
  'Male_Adult_06',
];

/**
 * Authoritative speaker-to-Rocketbox table synced 1:1 with Artico's v28 Gemini-TTS
 * scene-by-scene gender manifest across all 145 chapters (all 86 unique speaker labels).
 * Zero unmapped speakers and zero voice-gender mismatches across all 278 spoken scenes.
 */
export const SPEAKER_CLASSMATE_MAP: Record<string, ClassmateId> = {
  // --- 9 Named Female Friends (distinct approved Rocketbox identities) ---
  sakura: 'Female_Adult_11',
  emma: 'Female_Adult_15',
  jisoo: 'Female_Adult_12',
  hannah: 'Female_Adult_13',
  asha: 'Female_Adult_05',
  maya: 'Female_Adult_05',
  mei: 'Female_Adult_02',
  sabina: 'Female_Adult_07',
  momo: 'Female_Adult_08',
  sara: 'Female_Adult_01',
  jordan: 'Female_Adult_01',

  // --- Medical / Clinical Female Cast (v28 voice: Sulafat / Erinome — FEMALE) ---
  doctor: 'Medical_Female_02',
  pharmacist: 'Medical_Female_02',
  therapist: 'Medical_Female_02',
  nurse: 'Medical_Female_01',
  'pharmacy tech': 'Medical_Female_01',
  'clinic desk': 'Medical_Female_01',
  scheduler: 'Medical_Female_01',

  // --- 10 Named Male Friends (distinct approved Rocketbox identities) ---
  kenji: 'Male_Adult_04',
  sam: 'Male_Adult_02',
  'ta sam': 'Male_Adult_02',
  jake: 'Male_Adult_12',
  ben: 'Male_Adult_16',
  alex: 'Male_Adult_20',
  'alex rivera (leasing office)': 'Business_Male_01',
  wei: 'Male_Adult_08',
  minho: 'Male_Adult_07',
  rohan: 'Male_Adult_14',
  raju: 'Male_Adult_10',
  leo: 'Male_Adult_06',
  david: 'Male_Adult_06',

  // --- Senior / Formal / Business / Academic Male Cast (v28 voice: Schedar — MALE) ---
  neighbor: 'Business_Male_02',
  manager: 'Business_Male_02',
  interviewer: 'Business_Male_02',
  recruiter: 'Business_Male_02',
  advisor: 'Business_Male_02',
  client: 'Business_Male_02',
  'client lead': 'Business_Male_02',
  'product lead': 'Business_Male_02',
  professor: 'Business_Male_02',
  'prof. kim': 'Business_Male_02',
  'prof. ortiz': 'Business_Male_02',
  panelist: 'Business_Male_02',
  lead: 'Business_Male_02',
  ta: 'Male_Adult_14',

  // --- Desk / Transit / Civic / Banking Male Cast (v28 voice: Alnilam — MALE) ---
  banker: 'Business_Male_01',
  agent: 'Business_Male_01',
  'gate agent': 'Business_Male_01',
  'front desk': 'Business_Male_01',
  'lobby desk': 'Business_Male_01',
  receptionist: 'Business_Male_01',
  clerk: 'Business_Male_01',
  'dmv clerk': 'Business_Male_01',
  coordinator: 'Business_Male_01',
  specialist: 'Business_Male_01',
  proctor: 'Business_Male_01',
  office: 'Business_Male_01',
  officer: 'Police_Male_01',

  // --- Support / Tech / Everyday Male Cast (v28 voice: Alnilam — MALE) ---
  support: 'Business_Male_03',
  'support rep': 'Business_Male_03',
  tech: 'Business_Male_03',
  dispatcher: 'Business_Male_03',
  dispatch: 'Business_Male_03',
  driver: 'Male_Adult_12',
  customer: 'Male_Adult_20',
  teammate: 'Male_Adult_04',
  commuter: 'Male_Adult_20',
  rider: 'Male_Adult_16',
  passerby: 'Male_Adult_12',
  gymgoer: 'Male_Adult_16',
  moviegoer: 'Male_Adult_16',

  // --- Café / Hospitality / Retail Male Staff Cast (v28 voice: Algenib — MALE) ---
  barista: 'Male_Adult_06',
  server: 'Male_Adult_06',
  host: 'Male_Adult_06',
  cashier: 'Male_Adult_06',
  bartender: 'Male_Adult_06',
  associate: 'Male_Adult_06',
  'deli clerk': 'Male_Adult_06',
  'counter staff': 'Male_Adult_06',
  'crew member': 'Male_Adult_06',
  shopper: 'Male_Adult_16',
  seller: 'Male_Adult_20',
  attendant: 'Male_Adult_06',
  stylist: 'Male_Adult_06',
  barber: 'Male_Adult_12',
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

export function speakerGender(who: string): ClassmateGender {
  return CLASSMATES[baseClassmateForSpeaker(who)].gender;
}

/**
 * Assign a distinct, strictly gender-matched Rocketbox `full` classmate to every
 * unique speaker in a conversation scene so switching roles or rehearsing 3-person
 * scenes never reuses the exact same visual twin within a scene.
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

/**
 * Detects subtle classroom desk mood cues across all 145 chapters (including
 * explicit `remote` smartphone/laptop cues for phone & video-call scenes).
 */
export function detectClassroomMood(scene: ConversationCardBlock): ClassroomMood {
  if (remoteSceneMedium(scene.id)) return 'remote';
  const hay = `${resolveText(scene.title, 'en')} ${scene.setting ? resolveText(scene.setting, 'en') : ''}`.toLowerCase();
  if (/\b(clinic|doctor|nurse|pharmacy|pharmacist|hospital|dentist|therapist|appointment|symptom|checkup|prescription|urgent care)\b/.test(hay)) {
    return 'clinic';
  }
  if (/\b(caf[eé]|coffee|barista|latte|bakery|pastry|tea shop|espresso)\b/.test(hay)) {
    return 'cafe';
  }
  if (/\b(campus|university|college|classroom|lecture|professor|seminar|library|dorm|study group|exam|tutor|office hours|student)\b/.test(hay)) {
    return 'campus';
  }
  if (/\b(office|meeting|work|desk|team|colleague|boss|manager|interview|standup|client|presentation|project|coworker|recruiter|conference|quarterly|sprint|report|deadline|promotion)\b/.test(hay)) {
    return 'office';
  }
  if (/\b(restaurant|dinner|lunch|server|waiter|menu|bistro|bar|deli|table|brunch|pub|kitchen|potluck|barbecue|bbq|pizza|sushi|ramen|picnic)\b/.test(hay)) {
    return 'dining';
  }
  if (/\b(airport|train|station|bus|subway|flight|gate|hotel|taxi|commut|street|park|store|shop|grocery|market|mall|bank|dmv|post office|salon|barber|gym|ticket|theater|cinema|museum|lobby|elevator|sidewalk|supermarket|checkout|counter|return)\b/.test(hay)) {
    return 'transit';
  }
  return 'home';
}

/**
 * Classifies a spoken turn's pragmatic social tone so Rehearsal Studio adapts
 * smile warmth, brow empathy, head tilt, and seated tabletop gestures naturally
 * across all 1,118 turns in Chapters 1–145.
 */
export function classifyTurnTone(spokenText: string, turnIndex: number, totalTurns = 4): TurnTone {
  const text = spokenText.trim();
  if (!text) return 'neutral';

  if (
    turnIndex <= 1 &&
    /\b(morning|good morning|afternoon|evening|hi\b|hey\b|hello|how'?s it going|how are you|good to see|nice to meet|long time)\b/i.test(
      text
    )
  ) {
    return 'greeting';
  }
  if (
    turnIndex >= Math.max(2, totalTurns - 2) &&
    /\b(see you|take care|have a good|have a great|bye|catch you|talk soon|goodnight|good night|see ya)\b/i.test(text)
  ) {
    return 'farewell';
  }
  if (
    /\b(so sorry to hear|i'?m here for you|that'?s (?:so )?(?:tough|hard|rough)|sounds exhausting|must be (?:hard|tough|stressful)|condolences|take all the time)\b/i.test(
      text
    )
  ) {
    return 'empathy';
  }
  if (
    /\b(sorry|my bad|apologize|apologies|forgive|didn'?t mean|excuse me|unfortunately|i'?m afraid|hate to)\b/i.test(text)
  ) {
    return 'apology';
  }
  if (
    /\b(congrats|congratulations|awesome|amazing|love that|fantastic|happy birthday|so glad|great news|wonderful|that'?s great|sounds great|thrilled|excited)\b/i.test(
      text
    )
  ) {
    return 'enthusiastic';
  }
  if (
    /\b(actually|honestly|hmm|not sure|maybe|to be fair|kind of|sort of|i guess|well,|technically|might be)\b/i.test(text)
  ) {
    return 'hesitant';
  }
  if (text.includes('?')) {
    return 'question';
  }
  return 'neutral';
}
