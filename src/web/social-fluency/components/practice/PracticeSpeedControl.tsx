import React, { useEffect, useId, useRef, useState } from 'react';
import './practice-speed.css';

const SPEED_PRESETS: readonly number[] = [0.75, 1.0, 1.25, 1.5];
export function clampPracticeRate(value: number): number {
  if (!Number.isFinite(value)) return 1.0;
  return Math.round(Math.min(2.0, Math.max(0.5, value)) * 100) / 100;
}

const SpeedGaugeSvg: React.FC = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 14l4-4" />
    <path d="M3.34 17a10 10 0 1 1 17.32 0" />
  </svg>
);

const ChevronSmallSvg: React.FC = () => (
  <svg
    className="ar-speed-chevron"
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export default function PracticeSpeedControl({
  ui, rate: speechRate, setRate: setSpeechRate, open: speedOpen, onOpenChange: setSpeedOpen,
}: {
  ui: { speedLabel: string; resetSpeed: string };
  rate: number;
  setRate: (rate: number) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [speedPlacement, setPlacement] = useState<'up' | 'down'>('up');
  const [offset, setOffset] = useState(0);
  const speedWrapRef = useRef<HTMLDivElement | null>(null);
  const speedTriggerRef = useRef<HTMLButtonElement | null>(null);
  const popoverId = useId();
  const speedPct = `${((speechRate - 0.5) / 1.5) * 100}%`;

  function position() {
    const rect = speedTriggerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const viewport = window.visualViewport?.height ?? window.innerHeight;
    const below = viewport - rect.bottom - (window.innerWidth <= 600 ? 70 : 0);
    const prefersBelow = window.innerWidth > 600 && below >= 165;
    setPlacement(prefersBelow || below >= rect.top ? 'down' : 'up');
    const half = Math.min(128, (window.innerWidth - 26) / 2);
    const center = rect.left + rect.width / 2;
    setOffset(Math.max(half + 10, Math.min(window.innerWidth - half - 10, center)) - center);
  }

  useEffect(() => {
    if (!speedOpen) return;
    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !speedWrapRef.current?.contains(event.target)) setSpeedOpen(false);
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSpeedOpen(false);
        speedTriggerRef.current?.focus({preventScroll:true});
      }
    }
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleEscape);
    window.addEventListener('resize', position);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleEscape);
      window.removeEventListener('resize', position);
    };
  }, [speedOpen, setSpeedOpen]);

  const toggleSpeedPopover = () => {
    if (!speedOpen) position();
    setSpeedOpen(!speedOpen);
  };
  const nudgeRate = (delta: number) => setSpeechRate(clampPracticeRate(speechRate + delta));

  return (
          <div className="ar-speed-control" ref={speedWrapRef}>
            <button
              ref={speedTriggerRef}
              type="button"
              className={`ip-secondary ar-speed-trigger${speedOpen ? ' is-open' : ''}${
                speechRate !== 1 ? ' is-custom' : ''
              }`}
              aria-expanded={speedOpen}
              aria-haspopup="dialog"
              aria-controls={speedOpen ? popoverId : undefined}
              aria-label={`${ui.speedLabel}: ${speechRate.toFixed(2)}×`}
              onClick={toggleSpeedPopover}
            >
              <SpeedGaugeSvg />
              <span className="ar-speed-value">{speechRate.toFixed(2)}×</span>
              <ChevronSmallSvg />
            </button>

            {speedOpen && (
              <div
                className={`ar-speed-popover is-pop-${speedPlacement}`}
                id={popoverId} role="dialog"
                aria-label={ui.speedLabel}
                style={{'--speed-nudge':`${offset}px`} as React.CSSProperties}
              >
                <div className="ar-speed-head">
                  <span className="ar-speed-title">{ui.speedLabel}</span>
                  <strong className="ar-speed-readout">
                    {speechRate.toFixed(2)}×
                  </strong>
                  <button
                    type="button"
                    className="ar-speed-reset"
                    disabled={speechRate === 1}
                    onClick={() => setSpeechRate(1.0)}
                  >
                    {ui.resetSpeed}
                  </button>
                </div>

                <div className="ar-speed-slider-row">
                  <button
                    type="button"
                    className="ar-speed-step"
                    aria-label={ui.speedLabel + ' −0.01'}
                    disabled={speechRate <= 0.5}
                    onClick={() => nudgeRate(-0.01)}
                  >
                    &minus;
                  </button>
                  <input
                    type="range"
                    className="ar-speed-range"
                    min={0.5}
                    max={2.0}
                    step={0.01}
                    value={speechRate}
                    aria-label={ui.speedLabel}
                    style={{ '--speed-pct': speedPct } as React.CSSProperties}
                    onChange={(e) => setSpeechRate(clampPracticeRate(Number(e.target.value)))}
                  />
                  <button
                    type="button"
                    className="ar-speed-step"
                    aria-label={ui.speedLabel + ' +0.01'}
                    disabled={speechRate >= 2.0}
                    onClick={() => nudgeRate(0.01)}
                  >
                    +
                  </button>
                </div>

                <div className="ar-speed-presets">
                  {SPEED_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      className={`ar-speed-chip${
                        Math.abs(speechRate - preset) < 0.001 ? ' is-selected' : ''
                      }`}
                      onClick={() => setSpeechRate(preset)}
                    >
                      {preset.toFixed(2)}×
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
  );
}
