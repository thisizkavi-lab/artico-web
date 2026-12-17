import React, { Suspense, useCallback, useEffect, useState } from 'react';
import type { Stage3DWorldProps } from '../stage3d/Stage3DWorld';
import Toon2DCompareStage, { type CompareViewMode } from '../toon2d/Toon2DCompareStage';
import Toon2DStage from '../toon2d/Toon2DStage';
import { resolveInkStaging } from '../ink/direction';
import InkStage, { preloadTiming } from '../ink/InkStage';
import { preloadStagingArt } from '../ink/stage';
import LittlePrinceStage from './LittlePrinceStage';
import StudioShotPackStage from './StudioShotPackStage';
import '../stage3d/rocketbox-compare.css';

const LazyRocketboxStoryStage = React.lazy(() => import('../stage3d/RocketboxStoryStage'));

function isRocketboxPrototypeBlock(blockId?: string): blockId is 'l1-conv-1' | 'l1-conv-2' {
  return blockId === 'l1-conv-1' || blockId === 'l1-conv-2';
}

interface StudioRegistry {
  scenes?: Record<string, unknown>;
}

type StageOverride =
  | 'compare'
  | 'compare3d'
  | 'rocketbox3d'
  | 'rm2d'
  | 'ted2d'
  | 'toon2d'
  | 'legacy'
  | 'drawn'
  | 'drawn-seated'
  | null;

export function preloadInkStageBlock(blockId: string): void {
  const override = readStageOverride();
  if (override !== 'drawn' && override !== 'drawn-seated') return;
  const stagingId = resolveInkStaging(blockId, override);
  if (!stagingId) return;
  preloadStagingArt(stagingId);
  void preloadTiming(blockId).catch(() => {});
}

const REGISTRY_URL = `${import.meta.env?.BASE_URL ?? '/'}little-prince-studio/index.json`;
let cachedRegistryPromise: Promise<Set<string>> | null = null;

function loadStudioSceneSet(): Promise<Set<string>> {
  if (!cachedRegistryPromise) {
    cachedRegistryPromise = fetch(REGISTRY_URL)
      .then((r) => (r.ok ? (r.json() as Promise<StudioRegistry>) : { scenes: {} }))
      .then((data) => new Set(Object.keys(data?.scenes ?? {})))
      .catch(() => new Set<string>());
  }
  return cachedRegistryPromise;
}

function readStageOverride(): StageOverride {
  if (typeof window === 'undefined') return null;
  const search = window.location.search || '';
  const hashQuery = window.location.hash.includes('?')
    ? window.location.hash.slice(window.location.hash.indexOf('?'))
    : '';
  const combined = `${search}&${hashQuery}`;
  const stage = new URLSearchParams(search).get('stage') ?? new URLSearchParams(hashQuery).get('stage');
  if (stage === 'drawn' || stage === 'drawn-seated') return stage;
  if (stage === 'rocketbox3d' || combined.includes('stage=rocketbox3d')) return 'rocketbox3d';
  if (stage === 'compare3d' || combined.includes('stage=compare3d')) return 'compare3d';
  if (stage === '3d') return null;
  if (combined.includes('stage=compare')) return 'compare';
  if (combined.includes('stage=rm2d')) return 'rm2d';
  if (combined.includes('stage=ted2d')) return 'ted2d';
  if (combined.includes('stage=toon2d')) return 'toon2d';
  if (combined.includes('stage=legacy')) return 'legacy';
  return 'drawn';
}

export const HybridLittlePrinceStage: React.FC<Stage3DWorldProps> = (props) => {
  const { blockId } = props;
  // On a missing shot pack use the lesson's actual diorama and cast, not a generic substitute.
  const [unavailableShotPack, setUnavailableShotPack] = useState<string>();
  const onShotPackError = useCallback(() => setUnavailableShotPack(blockId), [blockId]);
  const [override, setOverride] = useState<StageOverride>(() => readStageOverride());
  const [protoMode, setProtoMode] = useState<'2d' | '3d' | 'split'>(() => {
    const initial = readStageOverride();
    if (initial === 'rocketbox3d') return '3d';
    if (initial === 'compare3d') return 'split';
    return '2d';
  });
  const [mode, setMode] = useState<'pending' | 'studio' | 'legacy'>(() =>
    !blockId || readStageOverride() === 'legacy' ? 'legacy' : 'pending'
  );

  useEffect(() => {
    const syncOverride = () => {
      const next = readStageOverride();
      setOverride(next);
      if (next === 'rocketbox3d') setProtoMode('3d');
      else if (next === 'compare3d') setProtoMode('split');
      else if (next === 'drawn' || next === 'drawn-seated') setProtoMode('2d');
    };
    window.addEventListener('hashchange', syncOverride);
    window.addEventListener('popstate', syncOverride);
    return () => {
      window.removeEventListener('hashchange', syncOverride);
      window.removeEventListener('popstate', syncOverride);
    };
  }, []);

  const inkStaging =
    override === 'drawn' || override === 'drawn-seated' || override === 'rocketbox3d' || override === 'compare3d'
      ? resolveInkStaging(blockId, override === 'drawn-seated' ? 'drawn-seated' : 'drawn')
      : null;

  useEffect(() => {
    if (
      inkStaging ||
      override === 'compare' ||
      override === 'rm2d' ||
      override === 'ted2d' ||
      override === 'toon2d'
    ) {
      return;
    }
    if (!blockId || override === 'legacy') {
      setMode('legacy');
      return;
    }
    let cancelled = false;
    loadStudioSceneSet().then((sceneSet) => {
      if (cancelled) return;
      setMode(sceneSet.has(blockId) ? 'studio' : 'legacy');
    });
    return () => {
      cancelled = true;
    };
  }, [blockId, override, inkStaging]);

  if (inkStaging && isRocketboxPrototypeBlock(blockId)) {
    const switcher = (
      <div className="rb-mode-bar" role="group" aria-label="Scene view mode">
        <button
          type="button"
          className={`rb-mode-btn${protoMode === '2d' ? ' is-active' : ''}`}
          aria-pressed={protoMode === '2d'}
          onClick={() => setProtoMode('2d')}
        >
          2D Illustrated
        </button>
        <button
          type="button"
          className={`rb-mode-btn${protoMode === '3d' ? ' is-active' : ''}`}
          aria-pressed={protoMode === '3d'}
          onClick={() => setProtoMode('3d')}
        >
          3D Rocketbox
        </button>
        <button
          type="button"
          className={`rb-mode-btn${protoMode === 'split' ? ' is-active' : ''}`}
          aria-pressed={protoMode === 'split'}
          onClick={() => setProtoMode('split')}
        >
          Side by Side
        </button>
      </div>
    );

    return (
      <div className="rb-stage-shell">
        {switcher}
        {protoMode === '2d' ? (
          <InkStage
            key={inkStaging}
            {...props}
            stagingId={inkStaging}
            seated={override === 'drawn-seated'}
          />
        ) : protoMode === '3d' ? (
          <Suspense fallback={<div className="rb-story-loading">Loading 3D Rocketbox scene…</div>}>
            <LazyRocketboxStoryStage {...props} sceneId={blockId} />
          </Suspense>
        ) : (
          <div className="rb-compare-grid">
            <div className="rb-compare-pane">
              <span className="rb-compare-badge">2D Illustrated</span>
              <InkStage
                key={`${inkStaging}-split`}
                {...props}
                onActorAnchors={undefined}
                stagingId={inkStaging}
                seated={override === 'drawn-seated'}
              />
            </div>
            <div className="rb-compare-pane">
              <span className="rb-compare-badge">3D Rocketbox (Full · Interactive Door)</span>
              <Suspense fallback={<div className="rb-story-loading">Loading 3D Rocketbox scene…</div>}>
                <LazyRocketboxStoryStage
                  {...props}
                  sceneId={blockId}
                  suppressAnchors
                  onReadyChange={undefined}
                />
              </Suspense>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (inkStaging) {
    return (
      <InkStage
        key={inkStaging}
        {...props}
        stagingId={inkStaging}
        seated={override === 'drawn-seated'}
      />
    );
  }
  if (override === 'compare' || override === 'rm2d' || override === 'ted2d') {
    const initialMode: CompareViewMode =
      override === 'rm2d' ? 'rick-morty' : override === 'ted2d' ? 'ted-spolitak' : 'split';
    return <Toon2DCompareStage {...props} initialMode={initialMode} />;
  }
  if (override === 'toon2d') {
    return <Toon2DStage {...props} />;
  }
  if (mode === 'pending') {
    return null;
  }
  if (mode === 'studio' && unavailableShotPack !== blockId) {
    return <StudioShotPackStage {...props} onLoadError={onShotPackError} />;
  }
  return <LittlePrinceStage {...props} />;
};

export default HybridLittlePrinceStage;
