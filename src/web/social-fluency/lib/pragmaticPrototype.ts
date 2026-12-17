import type { LessonData } from '../types/course';

export interface AuditedFlaggedTurn {
  turnId: string;
  quote: string;
  failureMode: string;
  explanation: string;
}

export interface PrototypeTurnSpec {
  turnId: string;
  who: string;
  side?: 'left' | 'right';
  speakerIndex?: number;
  avatar?: string;
  en: string;
  highlights: string[];
  actingBeat: string;
}

export interface AuditedConversation {
  convId: string;
  title: string;
  decision?: 'KEEP_OLD' | 'USE_PASS1' | 'REWRITE_CLEAN';
  decisionNote?: string;
  verdict: 'OK' | 'MINOR_TWEAK' | 'REWRITE_NEEDED';
  why: string;
  rerecordTurnIds: string[];
  originalSetting?: string;
  prototypeSetting?: string;
  originalTurns?: { turnId: string; who: string; side: string; en: string }[];
  flaggedTurns: AuditedFlaggedTurn[];
  prototypeTurns: PrototypeTurnSpec[];
}

export interface AuditedPhrasePatch {
  itemId: string;
  scope: 'cluster-prompt' | 'cluster-reply' | 'vocab-item' | 'vocab-example' | 'quiz-option';
  oldText: string;
  newText: string;
  why: string;
}

export interface AuditedLessonEntry {
  lessonNumber: number;
  title: string;
  unitRoman: string;
  unitTitle: string;
  subunitLetter: string;
  subunitTitle: string;
  verdict: 'OK' | 'MINOR_TWEAK' | 'REWRITE_NEEDED';
  summary: string;
  phrasePatches?: AuditedPhrasePatch[];
  conversations: AuditedConversation[];
}

export interface PragmaticAuditDataset {
  version: string;
  totalLessons: number;
  stats: {
    lessonVerdicts: Record<string, number>;
    conversationDecisions?: Record<string, number>;
    conversationVerdicts: Record<string, number>;
    turnFailureModes: Record<string, number>;
    phrasePatchScopes?: Record<string, number>;
    totalPhrasePatches?: number;
    totalSpokenTurns: number;
    turnsKeptAsIs: number;
    turnsNeedingRerecord: number;
  };
  lessons: AuditedLessonEntry[];
}

type ProtoAudioClip = [transcript: string, relUrl: string, seconds: number];

let datasetCache: PragmaticAuditDataset | null = null;
let datasetPromise: Promise<PragmaticAuditDataset | null> | null = null;

let protoAudioCache: Record<string, ProtoAudioClip> | null = null;
let protoAudioPromise: Promise<Record<string, ProtoAudioClip> | null> | null = null;

function readProtoParam(): string | null {
  if (typeof window === 'undefined' || !window.location) return null;
  const searchVal = new URLSearchParams(window.location.search ?? '').get('proto');
  if (searchVal) return searchVal.toLowerCase();
  const hash = window.location.hash ?? '';
  const hashIdx = hash.indexOf('?');
  if (hashIdx >= 0) {
    const hashVal = new URLSearchParams(hash.slice(hashIdx + 1)).get('proto');
    if (hashVal) return hashVal.toLowerCase();
  }
  return null;
}

export function getPragmaticMode(): 'pragmatic' | 'v27' | null {
  const raw = readProtoParam();
  if (raw === 'pragmatic' || raw === '1' || raw === 'true') return 'pragmatic';
  if (raw === 'v27' || raw === 'current' || raw === 'compare') return 'v27';
  return null;
}

export function isPragmaticProtoEnabled(): boolean {
  return getPragmaticMode() === 'pragmatic';
}

export function isPragmaticInspectorVisible(): boolean {
  return getPragmaticMode() !== null;
}

export function setPragmaticModeInUrl(nextMode: 'pragmatic' | 'v27'): void {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  url.searchParams.set('proto', nextMode);
  window.history.replaceState(null, '', url.toString());
  window.dispatchEvent(new CustomEvent('artico:pragmatic-mode-change', { detail: nextMode }));
}

function basePrefix(): string {
  const metaEnv = (import.meta as unknown as { env?: { BASE_URL?: string } }).env;
  return (metaEnv?.BASE_URL ?? '/').replace(/\/$/, '');
}

export async function loadPragmaticAuditDataset(): Promise<PragmaticAuditDataset | null> {
  if (datasetCache) return datasetCache;
  if (datasetPromise) return datasetPromise;

  datasetPromise = fetch(`${basePrefix()}/social-fluency-prototype/pragmatic-audit-145.json?v=pass2`)
    .then(async (res) => (res.ok ? ((await res.json()) as PragmaticAuditDataset) : null))
    .then((data) => {
      if (data && Array.isArray(data.lessons)) {
        datasetCache = data;
        return data;
      }
      return null;
    })
    .catch(() => null)
    .finally(() => {
      datasetPromise = null;
    });

  return datasetPromise;
}

export async function loadPragmaticProtoAudio(): Promise<Record<string, ProtoAudioClip> | null> {
  if (protoAudioCache) return protoAudioCache;
  if (protoAudioPromise) return protoAudioPromise;

  protoAudioPromise = fetch(`${basePrefix()}/ink-stage/audio-proto/index.json?v=pass2`)
    .then(async (res) => (res.ok ? ((await res.json()) as { clips?: Record<string, ProtoAudioClip> }) : null))
    .then((data) => {
      if (data?.clips && typeof data.clips === 'object') {
        protoAudioCache = data.clips;
        return protoAudioCache;
      }
      return null;
    })
    .catch(() => null)
    .finally(() => {
      protoAudioPromise = null;
    });

  return protoAudioPromise;
}

export function getProtoRecordedClip(
  key: string,
  transcript?: string
): { url: string; seconds: number } | null {
  if (!isPragmaticProtoEnabled() || !protoAudioCache) return null;
  const entry = protoAudioCache[key];
  if (!Array.isArray(entry)) return null;
  if (transcript !== undefined && transcript !== entry[0]) return null;
  return {
    url: `${basePrefix()}/${entry[1].replace(/^\//, '')}`,
    seconds: entry[2],
  };
}

export function applyAuditEntryToLessonData(
  lesson: LessonData,
  entry: AuditedLessonEntry
): LessonData {
  const cloned = structuredClone(lesson);
  const convMap = new Map<string, AuditedConversation>(
    entry.conversations.map((c) => [c.convId, c])
  );

  // Index phrase patches by exact itemId (supporting multiple patches per ID if needed)
  const patchesById = new Map<string, AuditedPhrasePatch[]>();
  for (const pp of entry.phrasePatches ?? []) {
    const list = patchesById.get(pp.itemId) ?? [];
    list.push(pp);
    patchesById.set(pp.itemId, list);
  }

  // Track patched text by ID + updated cluster first-reply for syncing practicePhrases.coupledReply
  const patchedTextById = new Map<string, string>();
  const patchedExampleById = new Map<string, string>();
  const promptFirstReplyById = new Map<string, string>();

  for (const sec of cloned.sections) {
    for (const block of sec.blocks) {
      if (block.kind === 'phrase-clusters') {
        for (const cluster of block.clusters) {
          for (const prompt of cluster.prompts) {
            const p = patchesById.get(prompt.id)?.find((x) => x.scope === 'cluster-prompt');
            if (p && p.newText.trim()) {
              prompt.en = p.newText;
              prompt.spokenText = p.newText;
              patchedTextById.set(prompt.id, p.newText);
            }
          }
          for (const reply of cluster.replies) {
            const p = patchesById.get(reply.id)?.find((x) => x.scope === 'cluster-reply');
            if (p && p.newText.trim()) {
              reply.en = p.newText;
              reply.spokenText = p.newText;
              patchedTextById.set(reply.id, p.newText);
            }
          }
          const firstReply = cluster.replies[0]?.en;
          if (firstReply) {
            for (const prompt of cluster.prompts) {
              promptFirstReplyById.set(prompt.id, firstReply);
            }
          }
        }
        for (const iv of block.inlineVocab ?? []) {
          const itemPatch = patchesById.get(iv.id)?.find((x) => x.scope === 'vocab-item');
          if (itemPatch && itemPatch.newText.trim()) {
            iv.en = itemPatch.newText;
            iv.spokenText = itemPatch.newText;
            patchedTextById.set(iv.id, itemPatch.newText);
          }
          const exPatch = patchesById.get(iv.id)?.find((x) => x.scope === 'vocab-example');
          if (exPatch && exPatch.newText.trim()) {
            iv.example = exPatch.newText;
            iv.exampleSpokenText = exPatch.newText;
            patchedExampleById.set(iv.id, exPatch.newText);
          }
        }
      } else if (block.kind === 'vocab-prep') {
        for (const grp of block.groups) {
          for (const item of grp.items) {
            const itemPatch = patchesById.get(item.id)?.find((x) => x.scope === 'vocab-item');
            if (itemPatch && itemPatch.newText.trim()) {
              item.en = itemPatch.newText;
              item.spokenText = itemPatch.newText;
              patchedTextById.set(item.id, itemPatch.newText);
            }
            const exPatch = patchesById.get(item.id)?.find((x) => x.scope === 'vocab-example');
            if (exPatch && exPatch.newText.trim()) {
              item.example = exPatch.newText;
              item.exampleSpokenText = exPatch.newText;
              patchedExampleById.set(item.id, exPatch.newText);
            }
          }
        }
      } else if (block.kind === 'conversation') {
        const auditConv = convMap.get(block.id);
        if (
          auditConv &&
          auditConv.decision !== 'KEEP_OLD' &&
          auditConv.verdict !== 'OK' &&
          Array.isArray(auditConv.prototypeTurns) &&
          auditConv.prototypeTurns.length > 0 &&
          block.mode === 'spoken'
        ) {
          if (auditConv.prototypeSetting) {
            if (block.setting && typeof block.setting === 'object') {
              block.setting = { ...block.setting, en: auditConv.prototypeSetting };
            } else {
              block.setting = auditConv.prototypeSetting;
            }
          }
          const origById = new Map(block.turns.map((t) => [t.id, t]));
          block.turns = auditConv.prototypeTurns.map((pt, idx) => {
            const orig = origById.get(pt.turnId) ?? block.turns[idx];
            const unchanged = orig && orig.en.trim() === pt.en.trim();
            return {
              id: pt.turnId,
              who: pt.who,
              avatar: orig?.avatar,
              side: pt.side ?? orig?.side ?? (idx % 2 === 0 ? 'left' : 'right'),
              speakerIndex: pt.speakerIndex ?? orig?.speakerIndex ?? (idx % 2),
              en: pt.en,
              spokenText: unchanged ? orig.spokenText : pt.en,
              highlights: pt.highlights,
              meaning: unchanged ? orig?.meaning : undefined,
            };
          });
        } else if (
          auditConv &&
          auditConv.decision !== 'KEEP_OLD' &&
          auditConv.verdict !== 'OK' &&
          Array.isArray(auditConv.prototypeTurns) &&
          auditConv.prototypeTurns.length > 0 &&
          block.mode === 'email-thread' &&
          Array.isArray(block.emails)
        ) {
          block.emails = auditConv.prototypeTurns.map((pt, idx) => {
            const orig = block.emails?.[idx];
            return {
              id: pt.turnId,
              from: pt.who,
              to: orig?.to,
              subject: orig?.subject ?? '',
              body: pt.en,
              spokenText: pt.en,
              highlights: pt.highlights,
            };
          });
        }
      }
    }
  }

  // Sync Practice flashcards (en, spokenText, vocabWord, coupledReply) with patched study clusters & vocab!
  for (const pp of cloned.practicePhrases ?? []) {
    const newMain = patchedTextById.get(pp.id);
    if (newMain) {
      if (pp.practiceKind === 'vocab') {
        pp.vocabWord = newMain;
        pp.vocabWordSpoken = newMain;
      } else {
        pp.en = newMain;
        pp.spokenText = newMain;
      }
    }
    const newEx = patchedExampleById.get(pp.id);
    if (newEx && pp.practiceKind === 'vocab') {
      pp.en = newEx;
      pp.spokenText = newEx;
    }
    const syncedReply = promptFirstReplyById.get(pp.id);
    if (syncedReply && pp.coupledReply && pp.coupledReply.en !== syncedReply) {
      pp.coupledReply = { en: syncedReply, spokenText: syncedReply };
    }
  }

  // Patch matching Situational Quiz options (scope: 'quiz-option')
  for (const q of cloned.situationalQuestions ?? []) {
    const qPatches = patchesById.get(q.id)?.filter((x) => x.scope === 'quiz-option') ?? [];
    for (const qp of qPatches) {
      const normOld = qp.oldText.trim().toLowerCase();
      const idx = q.options.findIndex((o) => o.trim().toLowerCase() === normOld);
      if (idx >= 0) {
        q.options[idx] = qp.newText;
      } else if (q.correctIndex >= 0 && q.correctIndex < q.options.length) {
        // Fallback: if oldText matches substring of correct option, update it cleanly
        if (q.options[q.correctIndex].toLowerCase().includes(normOld.slice(0, 20))) {
          q.options[q.correctIndex] = qp.newText;
        }
      }
    }
  }

  return cloned;
}

export async function applyPragmaticPrototypeToLesson(lesson: LessonData): Promise<LessonData> {
  if (!isPragmaticProtoEnabled()) return lesson;
  const [dataset] = await Promise.all([
    loadPragmaticAuditDataset(),
    loadPragmaticProtoAudio(),
  ]);
  if (!dataset) return lesson;

  const entry = dataset.lessons.find((l) => l.lessonNumber === lesson.lessonNumber);
  if (!entry) return lesson;

  return applyAuditEntryToLessonData(lesson, entry);
}
