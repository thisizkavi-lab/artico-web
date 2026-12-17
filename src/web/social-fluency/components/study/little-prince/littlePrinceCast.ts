import type { AvatarKey } from '../../../types/course';

export type LittlePrincePuppetId =
  | 'sam'
  | 'emma'
  | 'hannah'
  | 'jake'
  | 'sakura'
  | 'kenji'
  | 'momo'
  | 'raju'
  | 'asha'
  | 'sabina'
  | 'rohan'
  | 'mei'
  | 'wei'
  | 'minho'
  | 'jisoo'
  | 'ielts_examiner'
  | 'ielts_luke'
  | 'npc_staff'
  | 'npc_senior'
  | 'npc_clinician'
  | 'npc_agent';

export interface PuppetSpeakerInput {
  who: string;
  avatar?: AvatarKey;
  speakerIndex: number;
}

const DIRECT_NAME_MAP: Record<string, LittlePrincePuppetId> = {
  sam: 'sam',
  'ta sam': 'sam',
  emma: 'emma',
  hannah: 'hannah',
  jake: 'jake',
  sakura: 'sakura',
  kenji: 'kenji',
  momo: 'momo',
  raju: 'raju',
  asha: 'asha',
  sabina: 'sabina',
  rohan: 'rohan',
  mei: 'mei',
  wei: 'wei',
  minho: 'minho',
  jisoo: 'jisoo',
  luke: 'ielts_luke',
  examiner: 'ielts_examiner',
  coach: 'ielts_examiner',
  candidate: 'ielts_luke',
  'candidate a': 'ielts_luke',
  'candidate b': 'sam',
  speaker: 'ielts_luke',
  // Named guest regulars appearing across chapters
  ben: 'jake',
  alex: 'sam',
  maya: 'asha',
  leo: 'wei',
  sara: 'emma',
  jordan: 'hannah',
  david: 'kenji',
};

const AVATAR_FALLBACK_MAP: Record<AvatarKey, LittlePrincePuppetId> = {
  sara: 'emma',
  emma: 'hannah',
  maya: 'sabina',
  ben: 'rohan',
  alex: 'jake',
  leo: 'wei',
  sam: 'sam',
  dan: 'minho',
};

const FEMININE_FALLBACKS: readonly LittlePrincePuppetId[] = [
  'emma',
  'hannah',
  'sakura',
  'asha',
  'mei',
  'jisoo',
  'sabina',
  'momo',
];

const MASCULINE_FALLBACKS: readonly LittlePrincePuppetId[] = [
  'sam',
  'jake',
  'raju',
  'kenji',
  'rohan',
  'wei',
  'minho',
  'ielts_luke',
];

const ALL_FALLBACKS: readonly LittlePrincePuppetId[] = [
  'sam',
  'emma',
  'jake',
  'hannah',
  'sakura',
  'raju',
  'mei',
  'minho',
  'asha',
  'kenji',
  'jisoo',
  'rohan',
  'sabina',
  'wei',
  'momo',
];

const CLINICIAN_RE =
  /\b(doctor|dr\.?|nurse|pharmacist|pharmacy|dentist|therapist|clinic|scheduler|medical|clinician)\b/i;

const STAFF_RE =
  /\b(barista|server|bartender|cashier|host|deli|counter|vendor|seller|stylist|barber|associate|crew|attendant|waiter|waitress|baker)\b/i;

const AGENT_RE =
  /\b(agent|gate|front desk|lobby desk|reception|receptionist|clerk|dmv|officer|driver|dispatch|dispatcher|proctor|support|tech|specialist|office|coordinator|banker|teller|ticket|customs|airline)\b/i;

const SENIOR_RE =
  /\b(manager|recruiter|professor|prof\.?|interviewer|panelist|advisor|client|lead|boss|director|supervisor|landlord|neighbor|^ta$)\b/i;

function resolveSinglePuppet(input: PuppetSpeakerInput): {
  id: LittlePrincePuppetId;
  isExactNamed: boolean;
} {
  const raw = input.who.trim();
  const clean = raw.toLowerCase().replace(/\s+/g, ' ');

  if (DIRECT_NAME_MAP[clean]) {
    const isCore =
      clean === 'sam' ||
      clean === 'emma' ||
      clean === 'hannah' ||
      clean === 'jake' ||
      clean === 'sakura' ||
      clean === 'kenji' ||
      clean === 'momo' ||
      clean === 'raju' ||
      clean === 'asha' ||
      clean === 'sabina' ||
      clean === 'rohan' ||
      clean === 'mei' ||
      clean === 'wei' ||
      clean === 'minho' ||
      clean === 'jisoo' ||
      clean === 'luke' ||
      clean === 'examiner';
    return { id: DIRECT_NAME_MAP[clean]!, isExactNamed: isCore };
  }

  // Match first token for titles like "Prof. Kim" or "Sakura (host)"
  const firstWord = clean.replace(/[^a-z\s]/g, '').split(' ')[0] ?? '';
  if (firstWord && DIRECT_NAME_MAP[firstWord] && !SENIOR_RE.test(clean)) {
    return { id: DIRECT_NAME_MAP[firstWord]!, isExactNamed: false };
  }

  if (CLINICIAN_RE.test(clean)) return { id: 'npc_clinician', isExactNamed: false };
  if (STAFF_RE.test(clean)) return { id: 'npc_staff', isExactNamed: false };
  if (AGENT_RE.test(clean)) return { id: 'npc_agent', isExactNamed: false };
  if (SENIOR_RE.test(clean)) return { id: 'npc_senior', isExactNamed: false };

  if (input.avatar && AVATAR_FALLBACK_MAP[input.avatar]) {
    return { id: AVATAR_FALLBACK_MAP[input.avatar], isExactNamed: false };
  }

  const idx = Math.abs(input.speakerIndex) % ALL_FALLBACKS.length;
  return { id: ALL_FALLBACKS[idx]!, isExactNamed: false };
}

function isFeminineAvatar(avatar?: AvatarKey): boolean {
  return avatar === 'sara' || avatar === 'emma' || avatar === 'maya';
}

function isMasculineAvatar(avatar?: AvatarKey): boolean {
  return (
    avatar === 'ben' ||
    avatar === 'alex' ||
    avatar === 'leo' ||
    avatar === 'sam' ||
    avatar === 'dan'
  );
}

/**
 * Resolves a distinct Little Prince clay puppet for every speaker in a scene.
 * Exact named regulars always keep their signature puppet; guest or colliding
 * roles shift deterministically so two identical puppets never face each other.
 */
export function resolvePuppetIdsForScene(
  speakers: PuppetSpeakerInput[]
): LittlePrincePuppetId[] {
  const initial = speakers.map((s) => resolveSinglePuppet(s));
  const used = new Set<LittlePrincePuppetId>();
  const resolved: (LittlePrincePuppetId | null)[] = new Array(speakers.length).fill(null);

  // First pass: lock exact named regulars so their identity is invariant
  initial.forEach((item, idx) => {
    if (item.isExactNamed && !used.has(item.id)) {
      resolved[idx] = item.id;
      used.add(item.id);
    }
  });

  // Second pass: assign remaining speakers cleanly without duplicates
  initial.forEach((item, idx) => {
    if (resolved[idx]) return;
    if (!used.has(item.id)) {
      resolved[idx] = item.id;
      used.add(item.id);
      return;
    }

    const sp = speakers[idx]!;
    const pool = isFeminineAvatar(sp.avatar)
      ? FEMININE_FALLBACKS
      : isMasculineAvatar(sp.avatar)
        ? MASCULINE_FALLBACKS
        : ALL_FALLBACKS;

    // Deterministic start offset from speaker name so the replacement stays consistent across turns
    let hash = 0;
    for (let i = 0; i < sp.who.length; i++) {
      hash = (hash * 31 + sp.who.charCodeAt(i)) | 0;
    }
    const start = Math.abs(hash + sp.speakerIndex);
    let chosen: LittlePrincePuppetId = item.id;
    for (let step = 0; step < pool.length; step++) {
      const candidate = pool[(start + step) % pool.length]!;
      if (!used.has(candidate)) {
        chosen = candidate;
        break;
      }
    }
    if (used.has(chosen)) {
      for (const candidate of ALL_FALLBACKS) {
        if (!used.has(candidate)) {
          chosen = candidate;
          break;
        }
      }
    }
    resolved[idx] = chosen;
    used.add(chosen);
  });

  return resolved.map((id) => id ?? 'sam');
}
