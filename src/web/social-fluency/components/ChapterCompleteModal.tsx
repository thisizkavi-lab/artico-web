import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { MilestonePayload, MilestoneTier } from '../../milestoneCatalog';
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

interface ConfettiPiece {
  x: string;
  y: string;
  r: string;
  rx: string;
  c: string;
  d: string;
  s: number;
  shape: ConfettiShape;
}

interface ShowerPiece {
  left: string;
  drift: string;
  rot: string;
  flip: string;
  color: string;
  delay: string;
  dur: string;
  scale: number;
  shape: ConfettiShape;
}

const SHAPES: readonly ConfettiShape[] = ['petal', 'ribbon', 'star', 'dot'];

function buildBurstPieces(count: number, palette: string[], spreadMul: number): ConfettiPiece[] {
  const out: ConfettiPiece[] = [];
  for (let i = 0; i < count; i++) {
    const frac = i / Math.max(1, count - 1);
    const angle = (-Math.PI * 0.96) + frac * (Math.PI * 0.92) + ((i % 3) - 1) * 0.07;
    const radius = (118 + ((i * 47) % 108)) * spreadMul;
    const x = Math.round(Math.cos(angle) * radius);
    const y = Math.round(Math.sin(angle) * radius - 26);
    const rot = ((i * 67) % 240) - 120;
    const rx = ((i * 53) % 180) + 90;
    out.push({
      x: `${x}px`,
      y: `${y}px`,
      r: `${rot}deg`,
      rx: `${rx}deg`,
      c: palette[i % palette.length]!,
      d: `${(i * 22) % 180}ms`,
      s: Number((0.76 + ((i * 19) % 42) / 100).toFixed(2)),
      shape: SHAPES[i % SHAPES.length]!,
    });
  }
  return out;
}

function buildShowerPieces(count: number, palette: string[]): ShowerPiece[] {
  const out: ShowerPiece[] = [];
  for (let i = 0; i < count; i++) {
    const leftPct = 4 + ((i * 37 + (i % 5) * 11) % 92);
    const driftPx = ((i * 59) % 130) - 65;
    const rotDeg = ((i * 83) % 480) - 240;
    const flipDeg = 180 + ((i * 73) % 360);
    const delayMs = (i * 44) % 950;
    const durMs = 2150 + ((i * 71) % 1100);
    out.push({
      left: `${leftPct}%`,
      drift: `${driftPx}px`,
      rot: `${rotDeg}deg`,
      flip: `${flipDeg}deg`,
      color: palette[i % palette.length]!,
      delay: `${delayMs}ms`,
      dur: `${durMs}ms`,
      scale: Number((0.8 + ((i * 17) % 48) / 100).toFixed(2)),
      shape: SHAPES[i % SHAPES.length]!,
    });
  }
  return out;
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

  const burstPieces = useMemo(() => {
    if (tier === 'graduation') return buildBurstPieces(36, palette, 1.45);
    if (tier === 'course') return buildBurstPieces(30, palette, 1.32);
    if (tier === 'part') return buildBurstPieces(24, palette, 1.18);
    return buildBurstPieces(18, palette, 1.0);
  }, [tier, palette]);

  const showerPieces = useMemo(() => {
    if (tier === 'graduation') return buildShowerPieces(60, palette);
    if (tier === 'course') return buildShowerPieces(44, palette);
    if (tier === 'part') return buildShowerPieces(28, palette);
    return [];
  }, [tier, palette]);

  const [showConfetti, setShowConfetti] = useState(true);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const appEl = document.querySelector('.aw-app');
    appEl?.setAttribute('data-celebration-open', 'true');

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', onKey);
    const timer = window.setTimeout(() => setShowConfetti(false), 3800);
    return () => {
      appEl?.removeAttribute('data-celebration-open');
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(timer);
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
      {showConfetti && showerPieces.length > 0 && (
        <div className="ccm-shower" aria-hidden="true">
          {showerPieces.map((p, i) => (
            <span
              key={i}
              className={`ccm-drop is-${p.shape}`}
              style={
                {
                  left: p.left,
                  '--dx': p.drift,
                  '--dr': p.rot,
                  '--df': p.flip,
                  '--dc': p.color,
                  '--dd': p.delay,
                  '--dt': p.dur,
                  '--ds': String(p.scale),
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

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

        {showConfetti && (
          <div className="ccm-confetti" aria-hidden="true">
            {burstPieces.map((p, i) => (
              <span
                key={i}
                className={`ccm-piece is-${p.shape}`}
                style={
                  {
                    '--cx': p.x,
                    '--cy': p.y,
                    '--cr': p.r,
                    '--crx': p.rx,
                    '--cc': p.c,
                    '--cd': p.d,
                    '--cs': String(p.s),
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        )}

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
