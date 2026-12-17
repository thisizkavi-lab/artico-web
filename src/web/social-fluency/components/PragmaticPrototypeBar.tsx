import React, { useEffect, useState } from 'react';
import {
  getPragmaticMode,
  isPragmaticInspectorVisible,
  loadPragmaticAuditDataset,
  setPragmaticModeInUrl,
  type AuditedLessonEntry,
  type PragmaticAuditDataset,
} from '../lib/pragmaticPrototype';
import { stopSpeech } from '../lib/speech';

interface Props {
  lessonNumber: number;
  onModeChanged: () => void;
}

const VERDICT_LABEL: Record<string, string> = {
  OK: 'OK as-is',
  MINOR_TWEAK: 'Minor tweak',
  REWRITE_NEEDED: 'Rewrite needed',
};

const DECISION_LABEL: Record<string, string> = {
  KEEP_OLD: 'Keep v27 (OK)',
  USE_PASS1: 'Pass 1 clean fix',
  REWRITE_CLEAN: 'Pass 2 everyday rewrite',
};

export function PragmaticPrototypeBar({ lessonNumber, onModeChanged }: Props) {
  const [visible] = useState<boolean>(() => isPragmaticInspectorVisible());
  const [mode, setMode] = useState<'pragmatic' | 'v27'>(() =>
    getPragmaticMode() === 'v27' ? 'v27' : 'pragmatic'
  );
  const [dataset, setDataset] = useState<PragmaticAuditDataset | null>(null);

  useEffect(() => {
    if (!visible) return;
    let cancelled = false;
    void loadPragmaticAuditDataset().then((d) => {
      if (!cancelled) setDataset(d);
    });
    return () => {
      cancelled = true;
    };
  }, [visible]);

  if (!visible) return null;

  const entry: AuditedLessonEntry | undefined = dataset?.lessons.find(
    (l) => l.lessonNumber === lessonNumber
  );

  const switchTo = (next: 'pragmatic' | 'v27') => {
    if (next === mode) return;
    stopSpeech();
    setPragmaticModeInUrl(next);
    setMode(next);
    onModeChanged();
  };

  const jumpToLesson = (targetNum: number) => {
    if (targetNum < 1 || targetNum > 145) return;
    stopSpeech();
    const padded = String(targetNum).padStart(2, '0');
    window.location.hash = `#/lesson/${padded}/study`;
  };

  const rerecordCount =
    entry?.conversations.reduce((acc, c) => acc + c.rerecordTurnIds.length, 0) ?? 0;
  const patchCount = entry?.phrasePatches?.length ?? 0;

  return (
    <section
      aria-label="Pragmatic dialogue audit and prototype inspector"
      style={{
        margin: '0 0 18px',
        padding: '12px 14px',
        border: '1px solid #d9d6ce',
        borderRadius: '8px',
        background: '#faf9f5',
        color: '#1b1b18',
        fontSize: '13.5px',
        lineHeight: 1.45,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
          <strong style={{ fontWeight: 600 }}>
            Pass 2 Whole-Lesson Audit · Lesson {lessonNumber}/145
          </strong>
          {entry && (
            <span
              style={{
                padding: '2px 8px',
                borderRadius: '999px',
                fontSize: '12px',
                fontWeight: 600,
                background:
                  entry.verdict === 'OK'
                    ? '#e7f2ea'
                    : entry.verdict === 'MINOR_TWEAK'
                      ? '#f2ede0'
                      : '#f5e6e3',
                color:
                  entry.verdict === 'OK'
                    ? '#1f5430'
                    : entry.verdict === 'MINOR_TWEAK'
                      ? '#614815'
                      : '#7b2a20',
              }}
            >
              {VERDICT_LABEL[entry.verdict] ?? entry.verdict} · {patchCount} phrase patch
              {patchCount === 1 ? '' : 'es'} · {rerecordCount} dialogue turn
              {rerecordCount === 1 ? '' : 's'}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
          <div
            role="group"
            aria-label="Lesson version"
            style={{
              display: 'inline-flex',
              border: '1px solid #cfcac0',
              borderRadius: '6px',
              overflow: 'hidden',
              background: '#fff',
            }}
          >
            <button
              type="button"
              onClick={() => switchTo('pragmatic')}
              aria-pressed={mode === 'pragmatic'}
              style={{
                padding: '4px 10px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '12.5px',
                fontWeight: mode === 'pragmatic' ? 600 : 400,
                background: mode === 'pragmatic' ? '#1b1b18' : 'transparent',
                color: mode === 'pragmatic' ? '#fff' : '#3a3933',
              }}
            >
              Pass 2 Prototype
            </button>
            <button
              type="button"
              onClick={() => switchTo('v27')}
              aria-pressed={mode === 'v27'}
              style={{
                padding: '4px 10px',
                border: 'none',
                borderLeft: '1px solid #cfcac0',
                cursor: 'pointer',
                fontSize: '12.5px',
                fontWeight: mode === 'v27' ? 600 : 400,
                background: mode === 'v27' ? '#1b1b18' : 'transparent',
                color: mode === 'v27' ? '#fff' : '#3a3933',
              }}
            >
              Current v27
            </button>
          </div>

          {dataset && (
            <select
              aria-label="Jump to audited lesson"
              value={lessonNumber}
              onChange={(e) => jumpToLesson(Number(e.target.value))}
              style={{
                padding: '4px 8px',
                border: '1px solid #cfcac0',
                borderRadius: '6px',
                background: '#fff',
                fontSize: '12.5px',
                maxWidth: '230px',
              }}
            >
              {dataset.lessons.map((l) => {
                const decSummary = l.conversations
                  .map((c) => (c.decision === 'KEEP_OLD' ? 'OK' : 'FIX'))
                  .join('/');
                const pCount = l.phrasePatches?.length ?? 0;
                return (
                  <option key={l.lessonNumber} value={l.lessonNumber}>
                    L{String(l.lessonNumber).padStart(2, '0')} [{decSummary} · {pCount}p] {l.title}
                  </option>
                );
              })}
            </select>
          )}
        </div>
      </div>

      {entry && (
        <details style={{ marginTop: '8px' }}>
          <summary style={{ cursor: 'pointer', color: '#45433c', fontWeight: 500 }}>
            Whole-lesson audit &amp; side-by-side diff ({patchCount} phrases, {rerecordCount} turns)
          </summary>
          <div style={{ marginTop: '10px', display: 'grid', gap: '12px' }}>
            <div style={{ color: '#45433c' }}>{entry.summary}</div>

            {(entry.phrasePatches?.length ?? 0) > 0 && (
              <div
                style={{
                  padding: '10px 12px',
                  background: '#fff',
                  border: '1px solid #e6e2d8',
                  borderRadius: '6px',
                }}
              >
                <div style={{ fontWeight: 600, marginBottom: '6px' }}>
                  Phrase Clusters, Vocab &amp; Quiz Patches ({entry.phrasePatches!.length})
                </div>
                <div style={{ display: 'grid', gap: '6px' }}>
                  {entry.phrasePatches!.map((pp, idx) => (
                    <div
                      key={`${pp.itemId}-${idx}`}
                      style={{
                        padding: '6px 8px',
                        borderRadius: '4px',
                        background: '#fbf7ee',
                        fontSize: '12.5px',
                      }}
                    >
                      <div>
                        <code>{pp.itemId}</code> · <span>{pp.scope}</span>
                      </div>
                      <div style={{ color: '#8a3a2e', textDecoration: 'line-through' }}>
                        v27: “{pp.oldText}”
                      </div>
                      <div style={{ color: '#1b1b18', fontWeight: 500 }}>
                        Pass 2: “{pp.newText}”
                      </div>
                      <div style={{ color: '#646158' }}>{pp.why}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {entry.conversations.map((c) => (
              <div
                key={c.convId}
                style={{
                  padding: '10px 12px',
                  background: '#fff',
                  border: '1px solid #e6e2d8',
                  borderRadius: '6px',
                }}
              >
                <div style={{ fontWeight: 600, marginBottom: '4px' }}>
                  <code>{c.convId}</code> — {c.title} (
                  {DECISION_LABEL[c.decision ?? ''] ?? VERDICT_LABEL[c.verdict] ?? c.verdict})
                </div>
                <div style={{ color: '#4f4d46', marginBottom: c.decision === 'KEEP_OLD' ? 0 : '8px' }}>
                  {c.decisionNote ?? c.why}
                </div>
                {c.decision !== 'KEEP_OLD' && c.verdict !== 'OK' && (
                  <div style={{ display: 'grid', gap: '6px' }}>
                    {c.prototypeTurns.map((pt) => {
                      const orig = c.originalTurns?.find((o) => o.turnId === pt.turnId);
                      const changed = c.rerecordTurnIds.includes(pt.turnId);
                      return (
                        <div
                          key={pt.turnId}
                          style={{
                            padding: '6px 8px',
                            borderRadius: '4px',
                            background: changed ? '#fbf7ee' : '#f7f7f5',
                            fontSize: '12.5px',
                          }}
                        >
                          <div>
                            <strong>{pt.who}</strong> (<code>{pt.turnId}</code>){' '}
                            {changed ? '· Rewritten' : '· Kept v27 as-is'}
                          </div>
                          {changed && orig && (
                            <div style={{ color: '#8a3a2e', textDecoration: 'line-through' }}>
                              v27: “{orig.en}”
                            </div>
                          )}
                          <div style={{ color: '#1b1b18', fontWeight: changed ? 500 : 400 }}>
                            {changed ? 'Pass 2: ' : ''}“{pt.en}”
                          </div>
                          <div style={{ color: '#646158', fontStyle: 'italic' }}>
                            Stage beat: {pt.actingBeat}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </details>
      )}
    </section>
  );
}
