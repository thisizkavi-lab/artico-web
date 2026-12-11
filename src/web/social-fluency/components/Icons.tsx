import React from 'react';
import type { UnitRoman } from '../types/course';

export interface IconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
  title?: string;
}

function SvgBase({
  size = 18,
  className,
  style,
  title,
  children,
}: IconProps & { children: React.ReactNode }): JSX.Element {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

export type GlyphName =
  | 'book'
  | 'cards'
  | 'list'
  | 'headphones'
  | 'chevron'
  | 'chevron-left'
  | 'chevron-right'
  | 'speaker'
  | 'greeting'
  | 'user'
  | 'search'
  | 'compass';

export function GlyphSvg({
  name,
  size = 18,
  className,
}: {
  name: GlyphName;
  size?: number;
  className?: string;
}): JSX.Element {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {name === 'book' && (
        <path d="M12 6C8 3 4 4 3 5v14c3-2 6-1 9 1 3-2 6-3 9-1V5c-1-1-5-2-9 1Zm0 0v14" />
      )}
      {name === 'cards' && (
        <>
          <rect x="3.5" y="5.5" width="13.5" height="11" rx="2.2" />
          <path d="M7.5 19h11a2 2 0 0 0 2-2V8.5" />
          <path d="M7 9.5h6.5M7 12.8h4.2" />
        </>
      )}
      {name === 'list' && <path d="M8 6h12M8 12h12M8 18h12M4 6h.2M4 12h.2M4 18h.2" />}
      {name === 'headphones' && (
        <>
          <path d="M4 14v-3a8 8 0 0 1 16 0v3" />
          <rect x="3" y="12" width="4" height="8" rx="2" />
          <rect x="17" y="12" width="4" height="8" rx="2" />
        </>
      )}
      {name === 'chevron' && <path d="m8 10 4 4 4-4" />}
      {name === 'chevron-left' && <path d="m14.5 6-6 6 6 6" />}
      {name === 'chevron-right' && <path d="m9.5 6 6 6-6 6" />}
      {name === 'speaker' && (
        <>
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          <path d="M15 9a4 4 0 0 1 0 6" />
          <path d="M18 6a8 8 0 0 1 0 12" />
        </>
      )}
      {name === 'greeting' && (
        <path d="M4 21v-6a4 4 0 0 1 4-4h5a4 4 0 0 1 4 4v6M10.5 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 4l2-2M19 8h3M18 12l2 2" />
      )}
      {name === 'user' && (
        <path d="M20 21v-2a6 6 0 0 0-6-6h-4a6 6 0 0 0-6 6v2M12 9a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
      )}
      {name === 'search' && (
        <>
          <circle cx="11" cy="11" r="6.2" />
          <path d="m20 20-4.3-4.3" />
        </>
      )}
      {name === 'compass' && (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <path d="m15.2 8.8-2 4.4-4.4 2 2-4.4 4.4-2Z" />
        </>
      )}
    </svg>
  );
}

export function CurriculumGlyph({
  unitRoman = 'I',
  size = 30,
  className = 'curriculum-icon',
}: {
  unitRoman?: UnitRoman;
  size?: number;
  className?: string;
}): JSX.Element {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {unitRoman === 'I' && (
        <>
          <path d="M15.8 19.5v-1.4a3.6 3.6 0 0 0-3.6-3.6H6.8a3.6 3.6 0 0 0-3.6 3.6v1.4" />
          <circle cx="9.5" cy="8.5" r="3.2" />
          <path d="M20.8 19.5v-1.3a3.3 3.3 0 0 0-2.5-3.2" />
          <path d="M15.2 5.5a3.2 3.2 0 0 1 0 6" />
        </>
      )}
      {unitRoman === 'II' && (
        <>
          <path d="M6.2 8h11.6l.9 10.6a1.8 1.8 0 0 1-1.8 2H7.1a1.8 1.8 0 0 1-1.8-2L6.2 8Z" />
          <path d="M9 8V6.4a3 3 0 0 1 6 0V8" />
          <path d="m9.6 14.1 1.7 1.7 3.3-3.4" />
        </>
      )}
      {unitRoman === 'III' && (
        <>
          <rect x="3.5" y="7.5" width="17" height="12" rx="2.3" />
          <path d="M9 7.5V5.7A1.7 1.7 0 0 1 10.7 4h2.6A1.7 1.7 0 0 1 15 5.7v1.8" />
          <path d="M3.5 12.5h17" />
          <path d="M12 11.3v2.4" />
        </>
      )}
      {unitRoman === 'IV' && (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M3.7 12h16.6" />
          <path d="M12 3.5c2.4 2.3 3.7 5.3 3.7 8.5s-1.3 6.2-3.7 8.5c-2.4-2.3-3.7-5.3-3.7-8.5S9.6 5.8 12 3.5Z" />
        </>
      )}
      {unitRoman === 'V' && (
        <>
          <path d="M20.2 12.2a7.6 7.6 0 0 1-8 7.5c-1.5 0-2.9-.4-4.1-1.1L3.8 19.9l1.3-3.9A7.4 7.4 0 0 1 4 12a7.6 7.6 0 0 1 7.6-7.6h1" />
          <path d="m17.8 3.6.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8.8-2.1Z" />
          <path d="M8.5 11.8h5.2M8.5 14.8h3.3" />
        </>
      )}
    </svg>
  );
}

export function BookIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="M12 6.5C9 4.5 5.5 4.5 3.5 5.5v13c2-1 5.5-1 8.5 1 3-2 6.5-2 8.5-1v-13c-2-1-5.5-1-8.5 1Zm0 0v13" />
    </SvgBase>
  );
}

export function TargetIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.8" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </SvgBase>
  );
}

export function HeadphonesIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="M4 13a8 8 0 0 1 16 0" />
      <rect x="3.5" y="12.5" width="3.8" height="6.5" rx="1.6" />
      <rect x="16.7" y="12.5" width="3.8" height="6.5" rx="1.6" />
    </SvgBase>
  );
}

export function PlayIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none" />
    </SvgBase>
  );
}

export function StopIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <rect x="6.8" y="6.8" width="10.4" height="10.4" rx="2" fill="currentColor" stroke="none" />
    </SvgBase>
  );
}

export function SlowIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="M4 15.5a8 8 0 1 1 16 0" />
      <path d="m12 15.5-3.6-4.2" />
      <circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
    </SvgBase>
  );
}

export function EyeIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </SvgBase>
  );
}

export function EyeOffIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="M3 3l18 18" />
      <path d="M10.6 5.7c.5-.1.9-.2 1.4-.2 6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-3 3.8" />
      <path d="M6.4 7.4A16.8 16.8 0 0 0 2.5 12S6 18.5 12 18.5c1.6 0 3-.4 4.3-1.1" />
      <path d="M9.9 9.9a2.8 2.8 0 0 0 4 4" />
    </SvgBase>
  );
}

export function SearchIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <circle cx="11" cy="11" r="6.2" />
      <path d="m20 20-4.3-4.3" />
    </SvgBase>
  );
}

export function MicIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <rect x="9" y="3.5" width="6" height="10.5" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0" />
      <path d="M12 18v2.8M9 20.8h6" />
    </SvgBase>
  );
}

export function CheckIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="m5 12.5 4.2 4.2L19 7" />
    </SvgBase>
  );
}

export function AlertIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="M12 3.8 2.8 19.5h18.4L12 3.8Z" />
      <path d="M12 9.5v4.2" />
      <circle cx="12" cy="16.6" r="0.9" fill="currentColor" stroke="none" />
    </SvgBase>
  );
}

export function SparkIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="m12 3 2.1 5.6L19.8 11l-5.7 2.1L12 18.8l-2.1-5.7L4.2 11l5.7-2.4L12 3Z" />
      <path d="M19 16.5v3M17.5 18h3" />
    </SvgBase>
  );
}

export function ChevronDownIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="m6 9.5 6 6 6-6" />
    </SvgBase>
  );
}

export function ChevronRightIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="m9.5 6 6 6-6 6" />
    </SvgBase>
  );
}

export function ArrowLeftIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="M19 12H5m5-5-5 5 5 5" />
    </SvgBase>
  );
}

export function ArrowRightIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="M5 12h14m-5-5 5 5-5 5" />
    </SvgBase>
  );
}

export function LoopIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="m17 3.5 3 3-3 3" />
      <path d="M4 11.5v-1a4 4 0 0 1 4-4h12" />
      <path d="m7 20.5-3-3 3-3" />
      <path d="M20 12.5v1a4 4 0 0 1-4 4H4" />
    </SvgBase>
  );
}

export function MaskIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="M4 6.5c2.6-1.2 5.3-1.8 8-1.8s5.4.6 8 1.8v5.2c0 4.6-3.4 7.6-8 8.6-4.6-1-8-4-8-8.6V6.5Z" />
      <path d="M8.5 10.5h2M13.5 10.5h2" />
      <path d="M9.3 14.5c.8.8 1.7 1.2 2.7 1.2s1.9-.4 2.7-1.2" />
    </SvgBase>
  );
}

export function MenuIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </SvgBase>
  );
}

export function CloseIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </SvgBase>
  );
}

export function VolumeIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="M15.5 9a4 4 0 0 1 0 6" />
      <path d="M18.5 6.5a8 8 0 0 1 0 11" />
    </SvgBase>
  );
}

export function CompassIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.2 8.8-2 4.4-4.4 2 2-4.4 4.4-2Z" />
    </SvgBase>
  );
}

export function MapIcon(props: IconProps): JSX.Element {
  return (
    <SvgBase {...props}>
      <rect x="4" y="4" width="7" height="7" rx="1.6" />
      <rect x="13" y="4" width="7" height="7" rx="1.6" />
      <rect x="4" y="13" width="7" height="7" rx="1.6" />
      <rect x="13" y="13" width="7" height="7" rx="1.6" />
    </SvgBase>
  );
}
