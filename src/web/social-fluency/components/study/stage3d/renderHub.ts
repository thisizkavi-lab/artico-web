/**
 * Singleton Shared WebGL Render Hub & Adaptive Frame Scheduler for Social Fluency 3D Stages.
 *
 * Why this is dramatically faster in the browser:
 * 1. ONE persistent WebGL2 context across the entire SPA session (never hits browser
 *    8-16 WebGL context limits, zero per-card renderer creation, zero shader recompiles).
 * 2. ONE shared pre-baked RoomEnvironment PMREM cubemap computed once per session.
 * 3. Adaptive FPS per stage:
 *    - Speaking / turn-transitioning / freshly mounted stages: 60 fps silky lip-sync.
 *    - Visible idle stages (breathing & blinking): 20 fps (3x lower GPU cost).
 *    - Off-screen or background-tab stages: 0 fps (loop auto-sleeps completely!).
 * 4. GPU-accelerated 2D canvas blit (`drawImage`) keeps every scrolling card instant
 *    with zero teardown/rebuild when scrolling up and down a lesson page.
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface RegisteredStage3D {
  id: number;
  targetCanvas: HTMLCanvasElement;
  ctx2d: CanvasRenderingContext2D;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  getSize: () => { width: number; height: number };
  isVisible: () => boolean;
  isHighPriority: () => boolean;
  onFirstFrame?: () => void;
  onRenderError: () => void;
  animate: (nowSec: number, dt: number) => void;
  lastRenderMs: number;
  lastTickSec: number;
  dirty: boolean;
}

const MAX_DPR = 1.5;
const IDLE_FRAME_INTERVAL_MS = 48; // ~20 fps when visible & idle

class Stage3DRenderHub {
  private renderer: THREE.WebGLRenderer | null = null;
  private envRT: THREE.WebGLRenderTarget | null = null;
  private initFailed = false;
  private stages = new Map<number, RegisteredStage3D>();
  private nextId = 1;
  private rafId: number | null = null;
  private bufW = 0;
  private bufH = 0;
  private bufDpr = 1;
  private visibilityBound = false;

  public ensureRenderer(): {
    renderer: THREE.WebGLRenderer;
    envTexture: THREE.Texture;
  } | null {
    if (this.initFailed || typeof window === 'undefined') return null;
    if (this.renderer && this.envRT) {
      return { renderer: this.renderer, envTexture: this.envRT.texture };
    }

    try {
      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        failIfMajorPerformanceCaveat: true,
        alpha: false,
        powerPreference: 'high-performance',
        stencil: false,
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.06;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;

      const pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      const envRT = pmrem.fromScene(roomEnv, 0.04);
      roomEnv.dispose();
      pmrem.dispose();

      renderer.domElement.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        this.stopLoop();
      });
      renderer.domElement.addEventListener('webglcontextrestored', () => {
        for (const st of this.stages.values()) {
          st.dirty = true;
        }
        this.scheduleLoop();
      });

      this.renderer = renderer;
      this.envRT = envRT;
      this.bindVisibility();
      return { renderer, envTexture: envRT.texture };
    } catch {
      this.initFailed = true;
      return null;
    }
  }

  private bindVisibility(): void {
    if (this.visibilityBound || typeof document === 'undefined') return;
    this.visibilityBound = true;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.stopLoop();
      } else {
        for (const st of this.stages.values()) {
          st.dirty = true;
          st.lastTickSec = performance.now() / 1000;
        }
        this.scheduleLoop();
      }
    });
  }

  public register(
    opts: Omit<
      RegisteredStage3D,
      'id' | 'lastRenderMs' | 'lastTickSec' | 'dirty'
    >
  ): number {
    const id = this.nextId++;
    const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : 0;
    this.stages.set(id, {
      ...opts,
      id,
      lastRenderMs: 0,
      lastTickSec: nowSec,
      dirty: true,
    });
    this.scheduleLoop();
    return id;
  }

  public unregister(id: number): void {
    this.stages.delete(id);
    if (this.stages.size === 0) {
      this.stopLoop();
    }
  }

  public markDirty(id: number): void {
    const st = this.stages.get(id);
    if (!st) return;
    st.dirty = true;
    this.scheduleLoop();
  }

  private scheduleLoop(): void {
    if (this.rafId !== null || typeof window === 'undefined') return;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (this.stages.size === 0) return;
    this.rafId = window.requestAnimationFrame(this.tick);
  }

  private stopLoop(): void {
    if (this.rafId !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private renderSingleStage(
    renderer: THREE.WebGLRenderer,
    st: RegisteredStage3D,
    nowMs: number,
    dt: number
  ): void {
    const { width, height } = st.getSize();
    if (width < 4 || height < 4) return;
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    const backingW = Math.max(2, Math.round(width * dpr));
    const backingH = Math.max(2, Math.round(height * dpr));

    if (
      this.bufW !== width ||
      this.bufH !== height ||
      this.bufDpr !== dpr
    ) {
      this.bufW = width;
      this.bufH = height;
      this.bufDpr = dpr;
      renderer.setDrawingBufferSize(width, height, dpr);
    }

    if (
      st.targetCanvas.width !== backingW ||
      st.targetCanvas.height !== backingH
    ) {
      st.targetCanvas.width = backingW;
      st.targetCanvas.height = backingH;
    }

    st.animate(nowMs / 1000, dt);
    renderer.render(st.scene, st.camera);
    st.ctx2d.drawImage(renderer.domElement, 0, 0, backingW, backingH);
    st.onFirstFrame?.();
    st.onFirstFrame = undefined;
  }

  private tick = (nowMs: number): void => {
    this.rafId = null;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (this.stages.size === 0) return;

    const ready = this.ensureRenderer();
    if (!ready || ready.renderer.getContext().isContextLost()) return;

    let anyVisible = false;
    const nowSec = nowMs / 1000;

    for (const st of this.stages.values()) {
      if (!st.isVisible()) continue;
      anyVisible = true;

      const highPrio = st.isHighPriority();
      const elapsedMs = nowMs - st.lastRenderMs;

      if (!st.dirty && !highPrio && elapsedMs < IDLE_FRAME_INTERVAL_MS) {
        continue;
      }

      const dt = Math.min(0.06, Math.max(0.001, nowSec - st.lastTickSec));
      st.lastTickSec = nowSec;
      st.lastRenderMs = nowMs;
      st.dirty = false;
      // A failed frame should leave dialogue playable and the others running.
      try {
        this.renderSingleStage(ready.renderer, st, nowMs, dt);
      } catch (error) {
        this.unregister(st.id);
        st.onRenderError();
        console.warn('Conversation switched to dialogue', error);
      }
    }

    if (anyVisible) {
      this.rafId = window.requestAnimationFrame(this.tick);
    }
  };
}

export const stage3DRenderHub = new Stage3DRenderHub();
