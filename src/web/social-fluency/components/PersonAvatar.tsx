import React, { useId } from 'react';
import type { AvatarKey } from '../types/course';

export interface PersonAvatarProps {
  avatar?: AvatarKey;
  who?: string;
  speakerIndex?: number;
  size?: number;
  className?: string;
}

export const AVATAR_KEYS: readonly AvatarKey[] = [
  'alex',
  'sam',
  'sara',
  'ben',
  'emma',
  'leo',
  'maya',
  'dan',
];

const VALID_AVATAR_SET = new Set<string>(AVATAR_KEYS);

const NAME_ALIAS_MAP: Record<string, AvatarKey> = {
  alex: 'alex',
  alexander: 'alex',
  alexis: 'alex',
  sam: 'sam',
  samuel: 'sam',
  samantha: 'sam',
  sara: 'sara',
  sarah: 'sara',
  ben: 'ben',
  benjamin: 'ben',
  benny: 'ben',
  emma: 'emma',
  emily: 'emma',
  leo: 'leo',
  leon: 'leo',
  leonard: 'leo',
  maya: 'maya',
  mia: 'maya',
  dan: 'dan',
  daniel: 'dan',
  danny: 'dan',
  raju: 'leo',
  rohan: 'ben',
  sabina: 'maya',
  asha: 'maya',
  sakura: 'sara',
  momo: 'emma',
  kenji: 'alex',
  minho: 'dan',
  jisoo: 'sara',
  wei: 'sam',
  mei: 'emma',
  jake: 'dan',
  hannah: 'emma',
};

function hashText(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h | 0);
}

export function resolveAvatarKey(
  avatar?: AvatarKey,
  who?: string,
  speakerIndex?: number
): AvatarKey {
  if (avatar && VALID_AVATAR_SET.has(avatar)) {
    return avatar;
  }

  if (who && who.trim().length > 0) {
    const normalized = who.trim().toLowerCase();
    const tokens = normalized.split(/[^a-z]+/).filter(Boolean);
    for (const token of tokens) {
      const mapped = NAME_ALIAS_MAP[token];
      if (mapped) {
        return mapped;
      }
    }

    if (
      normalized === 'speaker a' ||
      normalized === 'person a' ||
      normalized === 'a'
    ) {
      return 'alex';
    }
    if (
      normalized === 'speaker b' ||
      normalized === 'person b' ||
      normalized === 'b'
    ) {
      return 'sara';
    }

    if (
      (normalized === 'you' ||
        normalized === 'question' ||
        normalized === 'reply') &&
      typeof speakerIndex === 'number' &&
      Number.isFinite(speakerIndex)
    ) {
      const idx = ((Math.trunc(speakerIndex) % AVATAR_KEYS.length) + AVATAR_KEYS.length) % AVATAR_KEYS.length;
      return AVATAR_KEYS[idx] ?? 'alex';
    }

    const idx = hashText(normalized) % AVATAR_KEYS.length;
    return AVATAR_KEYS[idx] ?? 'alex';
  }

  if (typeof speakerIndex === 'number' && Number.isFinite(speakerIndex)) {
    const idx =
      ((Math.trunc(speakerIndex) % AVATAR_KEYS.length) + AVATAR_KEYS.length) %
      AVATAR_KEYS.length;
    return AVATAR_KEYS[idx] ?? 'alex';
  }

  return 'alex';
}

const INK = '#2c3a47';

interface PortraitPalette {
  circleBg: '#f4f1ec' | '#eef2f6' | '#f5efe9' | '#eef4f2';
  skin: string;
  skinShadow: string;
  blush: string;
  hair: string;
  hairHighlight: string;
  topFill: string;
  topTrim: string;
  innerFill: string;
}

const PORTRAIT_PALETTES: Record<AvatarKey, PortraitPalette> = {
  alex: {
    circleBg: '#eef2f6',
    skin: '#ecc29d',
    skinShadow: '#d4a178',
    blush: '#df8574',
    hair: '#372b26',
    hairHighlight: '#59473f',
    topFill: '#5c7d86',
    topTrim: '#47656d',
    innerFill: '#faf6ef',
  },
  sam: {
    circleBg: '#f4f1ec',
    skin: '#a96e4a',
    skinShadow: '#8b5535',
    blush: '#9d4c40',
    hair: '#241f1e',
    hairHighlight: '#413836',
    topFill: '#c58f49',
    topTrim: '#a47334',
    innerFill: '#faf4ea',
  },
  sara: {
    circleBg: '#f5efe9',
    skin: '#f4d2b8',
    skinShadow: '#ddb090',
    blush: '#e68a7b',
    hair: '#6b3e2b',
    hairHighlight: '#8c563f',
    topFill: '#6d8b75',
    topTrim: '#54705c',
    innerFill: '#fbf7f0',
  },
  ben: {
    circleBg: '#eef4f2',
    skin: '#e5b995',
    skinShadow: '#cb9a73',
    blush: '#da806f',
    hair: '#4b382c',
    hairHighlight: '#6a5141',
    topFill: '#597392',
    topTrim: '#445b77',
    innerFill: '#f7fafc',
  },
  emma: {
    circleBg: '#f4f1ec',
    skin: '#f7d8c2',
    skinShadow: '#e1b79b',
    blush: '#e99082',
    hair: '#8d5334',
    hairHighlight: '#ad6b47',
    topFill: '#c1735c',
    topTrim: '#a35b46',
    innerFill: '#fbf5ee',
  },
  leo: {
    circleBg: '#eef2f6',
    skin: '#d69c73',
    skinShadow: '#bb7e55',
    blush: '#ca6d5d',
    hair: '#252e3a',
    hairHighlight: '#414f61',
    topFill: '#577461',
    topTrim: '#425b4b',
    innerFill: '#f6f1e7',
  },
  maya: {
    circleBg: '#f5efe9',
    skin: '#bd7f58',
    skinShadow: '#9e623e',
    blush: '#ad5548',
    hair: '#28201f',
    hairHighlight: '#473a38',
    topFill: '#7c6685',
    topTrim: '#614d69',
    innerFill: '#faf5f8',
  },
  dan: {
    circleBg: '#eef4f2',
    skin: '#8e593d',
    skinShadow: '#6f422a',
    blush: '#884139',
    hair: '#201b1a',
    hairHighlight: '#3b3331',
    topFill: '#857766',
    topTrim: '#6b5e4f',
    innerFill: '#edf2f7',
  },
};

function renderBackHair(key: AvatarKey, p: PortraitPalette): React.ReactNode {
  switch (key) {
    case 'sam':
      return (
        <g fill={p.hair} stroke={INK} strokeWidth="1.45" strokeLinejoin="round">
          <circle cx="14.6" cy="17.2" r="4.6" />
          <circle cx="33.4" cy="17.2" r="4.6" />
          <circle cx="16.2" cy="12.2" r="4.9" />
          <circle cx="31.8" cy="12.2" r="4.9" />
          <circle cx="20.8" cy="9.8" r="5.1" />
          <circle cx="27.4" cy="9.8" r="5.1" />
          <circle cx="24" cy="9.2" r="5.2" fill={p.hair} stroke="none" />
        </g>
      );
    case 'sara':
      return (
        <path
          d="M 14.2 16.5 C 12.6 22.5 12.8 29.2 15.8 32.2 L 32.4 32.2 C 35.2 29.2 35.4 22.5 33.8 16.5 Z"
          fill={p.hair}
          stroke={INK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      );
    case 'emma':
      return (
        <g>
          <circle
            cx="24.2"
            cy="8.6"
            r="5.1"
            fill={p.hair}
            stroke={INK}
            strokeWidth="1.5"
          />
          <path
            d="M 22.2 7.2 Q 24.5 6.0 26.8 7.5"
            fill="none"
            stroke={p.hairHighlight}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M 19.6 11.4 Q 24.2 9.8 28.8 11.4"
            fill="none"
            stroke="#c9735b"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </g>
      );
    case 'maya':
      return (
        <path
          d="M 13.8 16.5 C 11.5 23.0 11.8 31.0 13.6 36.8 L 34.4 36.8 C 36.2 31.0 36.5 23.0 34.2 16.5 Z"
          fill={p.hair}
          stroke={INK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      );
    case 'leo':
      return (
        <path
          d="M 14.4 18.5 C 13.0 21.5 13.5 25.5 15.2 27.6 M 33.6 18.5 C 35.0 21.5 34.5 25.5 32.8 27.6"
          fill="none"
          stroke={p.hair}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      );
    case 'alex':
    case 'ben':
    case 'dan':
      return null;
  }
}

function renderShouldersAndCollar(
  key: AvatarKey,
  p: PortraitPalette
): React.ReactNode {
  switch (key) {
    case 'alex':
    case 'leo':
    case 'dan':
      return (
        <g>
          <path
            d="M 7.5 48 C 9.2 38.4 15.2 34.8 20.5 34.2 L 27.5 34.2 C 32.8 34.8 38.8 38.4 40.5 48 Z"
            fill={p.topFill}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 19.6 34.3 Q 24 38.8 28.4 34.3 L 29.8 48 L 18.2 48 Z"
            fill={p.innerFill}
            stroke={INK}
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path
            d="M 19.8 34.2 L 16.2 39.2 L 19.4 41.0 M 28.2 34.2 L 31.8 39.2 L 28.6 41.0"
            fill={p.topTrim}
            stroke={INK}
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );
    case 'ben':
      return (
        <g>
          <path
            d="M 7.8 48 C 9.5 38.6 15.4 34.8 20.5 34.2 L 27.5 34.2 C 32.6 34.8 38.5 38.6 40.2 48 Z"
            fill={p.topFill}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon
            points="20.4,34.2 27.6,34.2 24,41.6"
            fill={p.innerFill}
            stroke={INK}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M 20.4 34.0 L 17.5 38.5 L 22.2 40.4 Z M 27.6 34.0 L 30.5 38.5 L 25.8 40.4 Z"
            fill={p.innerFill}
            stroke={INK}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </g>
      );
    case 'sara':
    case 'maya':
      return (
        <g>
          <path
            d="M 8.0 48 C 9.6 38.8 15.4 35.0 20.5 34.4 L 27.5 34.4 C 32.6 35.0 38.4 38.8 40.0 48 Z"
            fill={p.topFill}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 18.8 34.6 Q 24 41.2 29.2 34.6 Q 24 44.5 18.8 34.6 Z"
            fill={p.innerFill}
            stroke={INK}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </g>
      );
    case 'sam':
    case 'emma':
      return (
        <g>
          <path
            d="M 7.8 48 C 9.5 38.6 15.4 34.8 20.5 34.2 L 27.5 34.2 C 32.6 34.8 38.5 38.6 40.2 48 Z"
            fill={p.topFill}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 19.2 34.4 Q 24 38.6 28.8 34.4 Q 24 41.2 19.2 34.4 Z"
            fill={p.topTrim}
            stroke={INK}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M 13.5 42.8 Q 24 44.8 34.5 42.8"
            fill="none"
            stroke={p.innerFill}
            strokeWidth="1.6"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
        </g>
      );
  }
}

function renderFrontHair(key: AvatarKey, p: PortraitPalette): React.ReactNode {
  switch (key) {
    case 'alex':
      return (
        <g>
          <path
            d="M 14.8 20.2 C 14.2 14.2 17.5 9.6 24.2 9.5 C 30.8 9.5 34.2 13.6 33.2 19.8 C 32.4 16.4 30.2 14.8 27.4 14.6 C 23.6 14.4 19.8 16.8 16.6 16.2 C 15.6 17.2 15.2 18.6 14.8 20.2 Z"
            fill={p.hair}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 19.2 12.3 Q 24.4 10.6 28.8 12.6"
            fill="none"
            stroke={p.hairHighlight}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      );
    case 'sam':
      return (
        <g>
          <path
            d="M 15.0 19.0 C 14.6 14.4 18.2 11.4 24.0 11.4 C 29.8 11.4 33.4 14.4 33.0 19.0 C 31.2 16.2 28.4 15.2 24.0 15.4 C 19.6 15.2 16.8 16.2 15.0 19.0 Z"
            fill={p.hair}
            stroke={INK}
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <path
            d="M 18.4 10.8 A 2.4 2.4 0 0 1 22.6 10.4 M 25.4 10.4 A 2.4 2.4 0 0 1 29.6 10.8"
            fill="none"
            stroke={p.hairHighlight}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      );
    case 'sara':
      return (
        <g>
          <path
            d="M 14.5 21.0 C 14.0 13.6 18.2 9.8 24.2 9.8 C 30.4 9.8 34.0 13.8 33.5 21.2 C 32.4 17.2 29.4 14.5 24.6 14.2 C 20.4 15.8 17.0 17.6 14.5 21.0 Z"
            fill={p.hair}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 18.6 12.4 Q 23.6 10.8 28.4 12.8"
            fill="none"
            stroke={p.hairHighlight}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <circle
            cx="14.6"
            cy="23.5"
            r="1.2"
            fill="#eab658"
            stroke={INK}
            strokeWidth="0.9"
          />
        </g>
      );
    case 'ben':
      return (
        <g>
          <path
            d="M 15.0 19.8 C 14.5 13.6 18.0 10.0 24.2 10.0 C 30.4 10.0 33.6 13.8 33.0 19.8 C 32.0 16.5 29.8 14.6 26.8 14.2 L 20.2 13.2 C 18.4 15.2 16.4 17.0 15.0 19.8 Z"
            fill={p.hair}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line
            x1="20.2"
            y1="11.4"
            x2="20.8"
            y2="14.0"
            stroke={p.hairHighlight}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      );
    case 'emma':
      return (
        <g>
          <path
            d="M 14.8 20.6 C 14.4 14.0 18.4 10.4 24.0 10.4 C 29.6 10.4 33.6 14.0 33.2 20.6 C 31.8 16.8 28.4 14.6 24.2 13.8 C 20.0 14.6 16.4 16.8 14.8 20.6 Z"
            fill={p.hair}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 19.0 12.4 Q 24.0 11.0 29.0 12.4"
            fill="none"
            stroke={p.hairHighlight}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      );
    case 'leo':
      return (
        <g>
          <path
            d="M 14.4 20.4 C 13.8 13.6 17.8 9.2 24.0 9.2 C 30.4 9.2 34.2 13.6 33.6 20.4 C 32.2 16.6 29.6 14.8 26.8 15.8 C 24.6 13.8 22.0 14.2 19.8 16.0 C 17.6 15.0 15.8 16.8 14.4 20.4 Z"
            fill={p.hair}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 18.4 12.0 Q 23.8 10.4 29.0 12.2"
            fill="none"
            stroke={p.hairHighlight}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      );
    case 'maya':
      return (
        <g>
          <path
            d="M 14.3 21.4 C 13.8 13.8 18.0 9.8 24.0 9.8 C 30.0 9.8 34.2 13.8 33.7 21.4 C 32.0 17.0 28.4 14.6 24.0 13.6 C 19.6 14.6 16.0 17.0 14.3 21.4 Z"
            fill={p.hair}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 18.2 12.4 Q 23.8 10.8 29.6 12.4"
            fill="none"
            stroke={p.hairHighlight}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </g>
      );
    case 'dan':
      return (
        <g>
          <path
            d="M 15.2 19.0 C 15.0 13.2 18.4 10.2 24.0 10.2 C 29.6 10.2 33.0 13.2 32.8 19.0 C 31.6 15.6 28.8 14.2 24.0 14.2 C 19.2 14.2 16.4 15.6 15.2 19.0 Z"
            fill={p.hair}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 19.6 12.0 Q 24.0 11.0 28.4 12.0"
            fill="none"
            stroke={p.hairHighlight}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      );
  }
}

function renderGlasses(key: AvatarKey): React.ReactNode {
  if (key === 'ben') {
    return (
      <g>
        <rect
          x="16.6"
          y="18.2"
          width="6.4"
          height="4.6"
          rx="1.8"
          fill="#ffffff"
          fillOpacity="0.24"
          stroke={INK}
          strokeWidth="1.3"
        />
        <rect
          x="25.2"
          y="18.2"
          width="6.4"
          height="4.6"
          rx="1.8"
          fill="#ffffff"
          fillOpacity="0.24"
          stroke={INK}
          strokeWidth="1.3"
        />
        <path
          d="M 23.0 20.1 Q 24.1 19.5 25.2 20.1 M 15.0 19.8 L 16.6 19.9 M 31.6 19.9 L 33.0 19.8"
          fill="none"
          stroke={INK}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (key === 'maya') {
    return (
      <g>
        <circle
          cx="19.8"
          cy="20.5"
          r="3.1"
          fill="#ffffff"
          fillOpacity="0.22"
          stroke={INK}
          strokeWidth="1.3"
        />
        <circle
          cx="28.4"
          cy="20.5"
          r="3.1"
          fill="#ffffff"
          fillOpacity="0.22"
          stroke={INK}
          strokeWidth="1.3"
        />
        <path
          d="M 22.9 20.3 Q 24.1 19.6 25.3 20.3 M 15.0 20.1 L 16.7 20.3 M 31.5 20.3 L 33.0 20.1"
          fill="none"
          stroke={INK}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </g>
    );
  }

  return null;
}

function renderMouth(key: AvatarKey): React.ReactNode {
  if (key === 'sam' || key === 'emma') {
    return (
      <path
        d="M 21.0 25.4 Q 24.2 28.8 27.4 25.4 Q 24.2 26.2 21.0 25.4 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    );
  }

  if (key === 'alex' || key === 'leo') {
    return (
      <path
        d="M 21.2 26.0 Q 24.4 28.1 27.5 25.4"
        fill="none"
        stroke={INK}
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    );
  }

  return (
    <path
      d="M 21.1 25.7 Q 24.1 28.1 27.2 25.7"
      fill="none"
      stroke={INK}
      strokeWidth="1.45"
      strokeLinecap="round"
    />
  );
}

export const PersonAvatar: React.FC<PersonAvatarProps> = ({
  avatar,
  who,
  speakerIndex,
  size = 34,
  className,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const clipId = `person-avatar-clip-${uid}`;
  const resolved = resolveAvatarKey(avatar, who, speakerIndex);
  const palette = PORTRAIT_PALETTES[resolved];

  const classes = [
    'ar-person-avatar',
    `ar-person-avatar-${resolved}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className={classes}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        minWidth: `${size}px`,
        minHeight: `${size}px`,
        flexShrink: 0,
        display: 'block',
        borderRadius: '50%',
      }}
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="24" cy="24" r="23" />
        </clipPath>
      </defs>

      {/* Soft, calm neutral portrait circle */}
      <circle cx="24" cy="24" r="23" fill={palette.circleBg} />

      <g clipPath={`url(#${clipId})`}>
        {/* Back hair silhouette */}
        {renderBackHair(resolved, palette)}

        {/* Neck & warm jaw shadow (drawn behind collar so neckline wraps cleanly) */}
        <path
          d="M 20.6 28.4 L 20.0 37.5 L 28.0 37.5 L 27.4 28.4 Z"
          fill={palette.skin}
          stroke={INK}
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        <path
          d="M 20.9 29.6 Q 24.0 32.8 27.1 29.6 Z"
          fill={palette.skinShadow}
        />

        {/* Shoulders & calm editorial neckline */}
        {renderShouldersAndCollar(resolved, palette)}

        {/* Ears */}
        <ellipse
          cx="14.7"
          cy="21.6"
          rx="2.1"
          ry="2.9"
          fill={palette.skin}
          stroke={INK}
          strokeWidth="1.4"
        />
        <ellipse
          cx="33.3"
          cy="21.6"
          rx="2.1"
          ry="2.9"
          fill={palette.skin}
          stroke={INK}
          strokeWidth="1.4"
        />

        {/* Sculpted human head */}
        <path
          d="M 15.2 19.2 C 15.2 13.4 18.8 10.6 24.0 10.6 C 29.2 10.6 32.8 13.4 32.8 19.2 C 32.8 25.4 29.6 30.2 24.0 30.2 C 18.4 30.2 15.2 25.4 15.2 19.2 Z"
          fill={palette.skin}
          stroke={INK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Subtle neat stubble contour on Dan */}
        {resolved === 'dan' && (
          <path
            d="M 16.2 23.8 C 16.8 27.8 20.0 29.8 24.0 29.8 C 28.0 29.8 31.2 27.8 31.8 23.8 C 30.4 26.8 27.6 28.2 24.0 28.2 C 20.4 28.2 17.6 26.8 16.2 23.8 Z"
            fill={palette.hair}
            opacity="0.16"
          />
        )}

        {/* Warm cheek blush */}
        <ellipse
          cx="18.1"
          cy="23.6"
          rx="2.3"
          ry="1.25"
          fill={palette.blush}
          opacity="0.26"
        />
        <ellipse
          cx="30.0"
          cy="23.6"
          rx="2.3"
          ry="1.25"
          fill={palette.blush}
          opacity="0.26"
        />

        {/* Friendly eyebrows */}
        <path
          d="M 17.8 17.3 Q 19.9 16.1 21.8 17.0 M 26.4 17.0 Q 28.3 16.1 30.4 17.3"
          fill="none"
          stroke={INK}
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Expressive eyes with warm catchlights */}
        <ellipse cx="19.9" cy="20.4" rx="1.45" ry="1.8" fill={INK} />
        <circle cx="19.4" cy="19.8" r="0.58" fill="#ffffff" />
        <ellipse cx="28.3" cy="20.4" rx="1.45" ry="1.8" fill={INK} />
        <circle cx="27.8" cy="19.8" r="0.58" fill="#ffffff" />

        {/* Delicate nose */}
        <path
          d="M 24.2 20.2 Q 25.6 22.7 23.8 23.6"
          fill="none"
          stroke={INK}
          strokeWidth="1.35"
          strokeLinecap="round"
        />

        {/* Gentle friendly smile */}
        {renderMouth(resolved)}

        {/* Glasses on Ben & Maya */}
        {renderGlasses(resolved)}

        {/* Front hair silhouette */}
        {renderFrontHair(resolved, palette)}
      </g>

      {/* Subtle hairline portrait ring */}
      <circle
        cx="24"
        cy="24"
        r="22.4"
        fill="none"
        stroke={INK}
        strokeOpacity="0.13"
        strokeWidth="1.15"
      />
    </svg>
  );
};

export default PersonAvatar;
