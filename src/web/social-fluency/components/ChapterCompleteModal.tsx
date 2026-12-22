import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { MilestonePayload, MilestoneTier } from '../../milestoneCatalog';
import { setIOSChromeHidden, triggerIOSHaptic } from '../../iosCourseHost';
import { prefersReducedMotion } from '../../completionFeedback';
import './chapter-complete.css';

export interface ChapterCompleteModalProps {
  payload: MilestonePayload;
  lang: string;
  onClose: () => void;
}

// Curated Artico stationery pigment palette (no harsh neon)
const EDITORIAL_PALETTE = ['#2d5be3', '#2a8762', '#e5a632', '#de6b54', '#7b8cf2', '#52a384', '#eab949', '#c97897'];
const GRADUATION_PALETTE = ['#d99b26', '#f0c451', '#2d5be3', '#2a8762', '#e4ab3e', '#de6b54', '#8695f2', '#c88d1e'];

type ConfettiShape = 'ribbon' | 'petal' | 'star' | 'dot';

interface PhysicsParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  drag: number;
  wobble: number;
  wobbleSpeed: number;
  wobbleRadius: number;
  tiltAngle: number;
  tiltSpeed: number;
  spin: number;
  spinSpeed: number;
  size: number;
  color: string;
  shape: ConfettiShape;
  tick: number;
  maxTicks: number;
}

const SHAPES: readonly ConfettiShape[] = ['ribbon', 'petal', 'star', 'dot'];

/**
 * 60fps canvas-confetti ballistic physics engine (gravity, drag, 3D paper-card flutter & tilt).
 * Runs smoothly on Apple Silicon Metal compositor and respects Reduce Motion.
 */
function ConfettiCanvas({ tier, palette }: { tier: MilestoneTier; palette: string[] }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: PhysicsParticle[] = [];

    const spawnBurst = (opts: {
      originX: number;
      originY: number;
      angleDeg: number;
      spreadDeg: number;
      count: number;
      speedMin: number;
      speedMax: number;
      gravity?: number;
      maxTicks?: number;
    }) => {
      const cx = width * opts.originX;
      const cy = height * opts.originY;
      const baseAngle = (-opts.angleDeg * Math.PI) / 180;
      const spreadRad = (opts.spreadDeg * Math.PI) / 180;
      for (let i = 0; i < opts.count; i++) {
        const angle = baseAngle + (Math.random() - 0.5) * spreadRad;
        const speed = opts.speedMin + Math.random() * (opts.speedMax - opts.speedMin);
        particles.push({
          x: cx + (Math.random() - 0.5) * 14,
          y: cy + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: opts.gravity ?? 0.34,
          drag: 0.945 + Math.random() * 0.025,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.08 + Math.random() * 0.07,
          wobbleRadius: 0.65 + Math.random() * 0.9,
          tiltAngle: Math.random() * Math.PI * 2,
          tiltSpeed: 0.1 + Math.random() * 0.14,
          spin: Math.random() * Math.PI * 2,
          spinSpeed: (Math.random() - 0.5) * 0.18,
          size: 5.5 + Math.random() * 4.5,
          color: palette[Math.floor(Math.random() * palette.length)]!,
          shape: SHAPES[Math.floor(Math.random() * SHAPES.length)]!,
          tick: 0,
          maxTicks: (opts.maxTicks ?? 145) + Math.floor(Math.random() * 40),
        });
      }
    };

    const timers: number[] = [];

    if (tier === 'chapter') {
      spawnBurst({
        originX: 0.5,
        originY: 0.42,
        angleDeg: 90,
        spreadDeg: 115,
        count: 64,
        speedMin: 6.5,
        speedMax: 15.5,
        gravity: 0.33,
        maxTicks: 135,
      });
    } else if (tier === 'part' || tier === 'course') {
      spawnBurst({ originX: 0.12, originY: 0.72, angleDeg: 62, spreadDeg: 48, count: 48, speedMin: 11, speedMax: 21, gravity: 0.34, maxTicks: 165 });
      spawnBurst({ originX: 0.88, originY: 0.72, angleDeg: 118, spreadDeg: 48, count: 48, speedMin: 11, speedMax: 21, gravity: 0.34, maxTicks: 165 });
      timers.push(window.setTimeout(() => {
        spawnBurst({ originX: 0.5, originY: 0.38, angleDeg: 90, spreadDeg: 135, count: 44, speedMin: 6, speedMax: 14.5, gravity: 0.31, maxTicks: 150 });
      }, 240));
    } else {
      // Graduation: grand 3-wave cannon celebration
      spawnBurst({ originX: 0.1, originY: 0.76, angleDeg: 60, spreadDeg: 52, count: 60, speedMin: 12, speedMax: 23, gravity: 0.33, maxTicks: 185 });
      spawnBurst({ originX: 0.9, originY: 0.76, angleDeg: 120, spreadDeg: 52, count: 60, speedMin: 12, speedMax: 23, gravity: 0.33, maxTicks: 185 });
      timers.push(window.setTimeout(() => {
        spawnBurst({ originX: 0.5, originY: 0.36, angleDeg: 90, spreadDeg: 145, count: 55, speedMin: 7, speedMax: 16, gravity: 0.30, maxTicks: 170 });
      }, 260));
      timers.push(window.setTimeout(() => {
        spawnBurst({ originX: 0.25, originY: 0.18, angleDeg: 270, spreadDeg: 90, count: 28, speedMin: 2.5, speedMax: 6.5, gravity: 0.16, maxTicks: 180 });
        spawnBurst({ originX: 0.75, originY: 0.18, angleDeg: 270, spreadDeg: 90, count: 28, speedMin: 2.5, speedMax: 6.5, gravity: 0.16, maxTicks: 180 });
      }, 620));
    }

    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(2.2, Math.max(0.4, (now - lastTime) / 16.6667));
      lastTime = now;
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]!;
        p.tick += dt;
        if (p.tick >= p.maxTicks || p.y > height + 40) {
          particles.splice(i, 1);
          continue;
        }
        p.vx *= Math.pow(p.drag, dt);
        p.vy = p.vy * Math.pow(p.drag, dt) + p.gravity * dt;
        p.wobble += p.wobbleSpeed * dt;
        p.tiltAngle += p.tiltSpeed * dt;
        p.spin += p.spinSpeed * dt;
        p.x += (p.vx + Math.cos(p.wobble) * p.wobbleRadius) * dt;
        p.y += p.vy * dt;

        const life = p.tick / p.maxTicks;
        const alpha = life < 0.7 ? 0.94 : Math.max(0, (1 - life) / 0.3) * 0.94;
        const flipScale = 0.28 + 0.72 * Math.abs(Math.cos(p.tiltAngle));

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.spin);
        ctx.scale(1, flipScale);
        ctx.fillStyle = p.color;

        if (p.shape === 'ribbon') {
          const w = p.size * 1.45;
          const h = p.size * 0.56;
          ctx.beginPath();
          ctx.roundRect(-w / 2, -h / 2, w, h, 2);
          ctx.fill();
        } else if (p.shape === 'petal') {
          const r = p.size * 0.65;
          ctx.beginPath();
          ctx.ellipse(0, 0, r * 0.72, r * 1.15, 0.35, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'star') {
          const r = p.size * 0.72;
          ctx.beginPath();
          ctx.moveTo(0, -r);
          ctx.quadraticCurveTo(r * 0.22, -r * 0.22, r, 0);
          ctx.quadraticCurveTo(r * 0.22, r * 0.22, 0, r);
          ctx.quadraticCurveTo(-r * 0.22, r * 0.22, -r, 0);
          ctx.quadraticCurveTo(-r * 0.22, -r * 0.22, 0, -r);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.38, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(frame);
      }
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('resize', resize);
    };
  }, [tier, palette]);

  return <canvas ref={canvasRef} className="ccm-confetti-canvas" aria-hidden="true" />;
}

/**
 * Handcrafted Artico editorial ink-seal emblem.
 * Draws an organic calligraphic ring, motif, and botanical accents rather than a generic solid circle.
 */
function ArticoMilestoneSeal({ tier }: { tier: MilestoneTier }) {
  const isLaurel = tier === 'course' || tier === 'graduation';
  return (
    <div className={`ccm-seal is-tier-${tier}`} aria-hidden="true">
      <span className="ccm-seal-wash" />
      <span className="ccm-seal-ripple" />
      {tier !== 'chapter' && <span className="ccm-seal-ripple is-outer" />}

      <svg className="ccm-seal-svg" viewBox="0 0 112 112" fill="none">
        {/* Hand-drawn twin botanical laurel sprigs for Course & Graduation tiers */}
        {isLaurel && (
          <g className="ccm-laurel" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
            <path className="ccm-laurel-stem" d="M35 88 C21 76, 16 56, 24 35" />
            <path className="ccm-laurel-leaf is-l1" d="M22 65 C15 62, 13 55, 19 52 C23 55, 24 61, 22 65Z" />
            <path className="ccm-laurel-leaf is-l2" d="M21 50 C14 45, 15 37, 21 36 C24 41, 24 46, 21 50Z" />
            <path className="ccm-laurel-leaf is-l3" d="M28 77 C21 77, 17 71, 22 67 C27 68, 29 73, 28 77Z" />

            <path className="ccm-laurel-stem" d="M77 88 C91 76, 96 56, 88 35" />
            <path className="ccm-laurel-leaf is-l1" d="M90 65 C97 62, 99 55, 93 52 C89 55, 88 61, 90 65Z" />
            <path className="ccm-laurel-leaf is-l2" d="M91 50 C98 45, 97 37, 91 36 C88 41, 88 46, 91 50Z" />
            <path className="ccm-laurel-leaf is-l3" d="M84 77 C91 77, 95 71, 90 67 C85 68, 83 73, 84 77Z" />
          </g>
        )}

        {/* Subtle dashed inner ring for Part / Course / Graduation */}
        {tier !== 'chapter' && (
          <circle
            className="ccm-seal-inner-ring"
            cx="56"
            cy="56"
            r="35"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 4.5"
            opacity="0.38"
          />
        )}

        {/* Organic hand-drawn calligraphy ink circle (drawn live via stroke-dashoffset) */}
        <path
          className="ccm-seal-ring-path"
          d="M56 26.5 C72.8 25.8, 86.2 39.2, 85.6 56.2 C85.1 73.1, 71.8 85.9, 55.3 85.5 C38.8 85.1, 26.1 71.6, 26.5 55.4 C26.9 39.8, 39.2 27.3, 54.6 26.6"
          stroke="currentColor"
          strokeWidth="2.15"
          strokeLinecap="round"
        />

        {/* Bespoke center glyph per tier */}
        {tier === 'graduation' ? (
          <g className="ccm-seal-motif" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path className="ccm-motif-stroke" d="M38.5 53.5 L56 44.5 L73.5 53.5 L56 62.5 Z" />
            <path className="ccm-motif-stroke is-d2" d="M44.5 57 V65.5 C44.5 68.5, 49.6 71, 56 71 C62.4 71, 67.5 68.5, 67.5 65.5 V57" />
            <path className="ccm-motif-stroke is-d3" d="M73.5 53.5 V63.5" />
          </g>
        ) : tier === 'part' || tier === 'course' ? (
          <g className="ccm-seal-motif">
            {/* Editorial 4-point compass star */}
            <path
              className="ccm-motif-star"
              d="M56 40.5 C57.8 49.8, 62.2 54.2, 71.5 56 C62.2 57.8, 57.8 62.2, 56 71.5 C54.2 62.2, 49.8 57.8, 40.5 56 C49.8 54.2, 54.2 49.8, 56 40.5 Z"
              fill="currentColor"
              fillOpacity="0.16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="56" cy="56" r="2.2" fill="currentColor" className="ccm-motif-dot" />
          </g>
        ) : (
          <path
            className="ccm-check-path"
            d="M44.5 56.8 L52.2 64.4 L68.5 47.2"
            stroke="currentColor"
            strokeWidth="2.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Delicate 4-point ink sparkles blooming around the seal */}
        <path className="ccm-spark is-s1" d="M89 28 L90.6 32.4 L95 34 L90.6 35.6 L89 40 L87.4 35.6 L83 34 L87.4 32.4 Z" fill="currentColor" />
        <path className="ccm-spark is-s2" d="M23 30 L24.2 33.3 L27.5 34.5 L24.2 35.7 L23 39 L21.8 35.7 L18.5 34.5 L21.8 33.3 Z" fill="currentColor" />
        <circle className="ccm-spark is-s3" cx="84" cy="82" r="2.1" fill="currentColor" />
        <circle className="ccm-spark is-s4" cx="27" cy="79" r="1.7" fill="currentColor" />
      </svg>
    </div>
  );
}

export const ChapterCompleteModal: React.FC<ChapterCompleteModalProps> = ({
  payload,
  lang,
  onClose,
}) => {
  const { tier } = payload;
  const palette = tier === 'graduation' ? GRADUATION_PALETTE : EDITORIAL_PALETTE;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const appEl = document.querySelector('.aw-app');
    appEl?.setAttribute('data-celebration-open', 'true');
    setIOSChromeHidden(true);
    triggerIOSHaptic('success');

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      appEl?.removeAttribute('data-celebration-open');
      setIOSChromeHidden(false);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const host =
    (typeof document !== 'undefined' && document.querySelector('.aw-app')) ||
    (typeof document !== 'undefined' ? document.body : null);
  if (!host) return null;

  return createPortal(
    <div
      className={`ccm-backdrop is-tier-${tier}`}
      role="dialog"
      aria-modal="true"
      aria-label={payload.dialogAria}
      lang={lang}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <ConfettiCanvas tier={tier} palette={palette} />

      <div className={`ccm-card is-tier-${tier}`}>
        <button
          type="button"
          className="ccm-close"
          onClick={onClose}
          aria-label={payload.closeAria}
        >
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
            <path d="M5.5 5.5 14.5 14.5M14.5 5.5 5.5 14.5" />
          </svg>
        </button>

        <ArticoMilestoneSeal tier={tier} />

        <p className="ccm-kicker">{payload.kicker}</p>
        <h2 className="ccm-heading">{payload.heading}</h2>
        <p className="ccm-body">{payload.body}</p>

        <div className="ccm-actions">
          <a
            className="ccm-btn-primary"
            href={payload.primaryAction.href}
            onClick={() => onClose()}
          >
            <span>{payload.primaryAction.label}</span>
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4.5 10h11m-4.5-4.5L15.5 10 11 14.5" />
            </svg>
          </a>

          <div className="ccm-links">
            <a
              className="ccm-link"
              href={payload.secondaryAction.href}
              onClick={() => onClose()}
            >
              {payload.secondaryAction.label}
            </a>
            {payload.tertiaryAction && (
              <>
                <span className="ccm-link-dot" aria-hidden="true">·</span>
                <a
                  className="ccm-link"
                  href={payload.tertiaryAction.href}
                  onClick={() => onClose()}
                >
                  {payload.tertiaryAction.label}
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </div>,
    host
  );
};
