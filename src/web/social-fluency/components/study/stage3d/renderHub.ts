// Share one WebGL context across all cards. Each card keeps its own last frame,
// so an idle conversation costs no animation ticks or redraws.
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
  isAnimating: (nowMs: number) => boolean;
  onFirstFrame?: () => void;
  onRenderError: () => void;
  animate: (nowSec: number, dt: number, settled: boolean) => void;
  nextFrameMs: number;
  lastShadowMs: number;
  lastTickSec: number;
  dirty: boolean;
}

// Start conservatively on older machines. If the GPU misses successive frame
// deadlines, also scale down on machines that don't expose hardware hints.
function limitedHardware(): boolean {
  if (typeof navigator === 'undefined') return false;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  return navigator.hardwareConcurrency <= 4 || (memory !== undefined && memory <= 4);
}

class Stage3DRenderHub {
  private economical = limitedHardware();
  private missedFrames = 0;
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

  public get shadowSize(): number {
    return this.economical ? 512 : 1024;
  }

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
      renderer.shadowMap.autoUpdate = false;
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
      'id' | 'nextFrameMs' | 'lastShadowMs' | 'lastTickSec' | 'dirty'
    >
  ): number {
    const id = this.nextId++;
    const nowSec = typeof performance !== 'undefined' ? performance.now() / 1000 : 0;
    this.stages.set(id, {
      ...opts,
      id,
      nextFrameMs: 0,
      lastShadowMs: -Infinity,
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
    dt: number,
    settled: boolean
  ): void {
    const { width, height } = st.getSize();
    if (width < 4 || height < 4) return;
    // The screen-space labels and transcript stay at native resolution.
    const pixelBudget = this.economical ? 420_000 : 1_200_000;
    const dpr = Math.min(
      window.devicePixelRatio || 1,
      this.economical ? 1 : 1.5,
      Math.sqrt(pixelBudget / (width * height))
    );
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

    // Shadow maps belong to each scene's light. Reuse them between updates
    // while still sampling mouth shapes from the audio clock every frame.
    const refreshShadow = st.dirty || settled || nowMs - st.lastShadowMs >= (this.economical ? 96 : 48);
    renderer.shadowMap.needsUpdate = refreshShadow;
    if (refreshShadow) st.lastShadowMs = nowMs;
    st.dirty = false;
    st.animate(nowMs / 1000, dt, settled);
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

    let keepAnimating = false;
    const nowSec = nowMs / 1000;

    for (const st of this.stages.values()) {
      if (!st.isVisible()) continue;

      const moving = st.isAnimating(nowMs);
      if (!st.dirty && !moving && !st.nextFrameMs) continue;
      if (moving) {
        keepAnimating = true;
        if (!st.dirty && nowMs + 1 < st.nextFrameMs) continue;

        if (!this.economical && !st.dirty && st.nextFrameMs) {
          this.missedFrames = nowMs - st.nextFrameMs > 14 ? this.missedFrames + 1 : 0;
          if (this.missedFrames >= 5) this.economical = true;
        }
        const interval = 1000 / (this.economical ? 30 : 60);
        // Preserve cadence on displays whose refresh isn't a multiple of 60.
        // After a stall, skip missed frames instead of trying to catch up.
        const due = st.dirty || nowMs - st.nextFrameMs >= interval ? nowMs : st.nextFrameMs;
        st.nextFrameMs = due + interval;
      } else {
        // One last, fully settled pose avoids freezing a blink or open mouth.
        st.nextFrameMs = 0;
      }

      const dt = Math.min(0.08, Math.max(0.001, nowSec - st.lastTickSec));
      st.lastTickSec = nowSec;
      // A failed frame should leave dialogue playable and the others running.
      try {
        this.renderSingleStage(ready.renderer, st, nowMs, dt, !moving);
      } catch (error) {
        this.unregister(st.id);
        st.onRenderError();
        console.warn('Conversation switched to dialogue', error);
      }
    }

    if (keepAnimating) this.scheduleLoop();
  };
}

export const stage3DRenderHub = new Stage3DRenderHub();
