// Warm editorial human avatars, situation-personalized scene illustrations,
// icons, and visual breakdowns for The Other Half of English visual guide.

const CHARACTERS = {
  maya: {
    bg: '#E8EFFC',
    skin: '#C48762',
    skinShade: '#A96D4A',
    blush: '#C96B5C',
    hair: '#261E1D',
    hairHi: '#463836',
    top: '#4A639C',
    topTrim: '#394E7E',
    inner: '#FAF6F0',
    hairStyle: 'bob-tucked',
    glasses: true,
  },
  you: {
    bg: '#E8F2EE',
    skin: '#E4B793',
    skinShade: '#CA9A74',
    blush: '#DC8272',
    hair: '#2E2521',
    hairHi: '#50413B',
    top: '#4D736A',
    topTrim: '#3B5B53',
    inner: '#FAF7F2',
    hairStyle: 'short-layered',
    glasses: false,
  },
  sam: {
    bg: '#F3EFE8',
    skin: '#B97C56',
    skinShade: '#9B613E',
    blush: '#AE594B',
    hair: '#231D1C',
    hairHi: '#423735',
    top: '#C78F4A',
    topTrim: '#A67335',
    inner: '#FBF6EC',
    hairStyle: 'curly',
    glasses: false,
  },
  emma: {
    bg: '#F7EFE8',
    skin: '#F5D5BE',
    skinShade: '#DEB497',
    blush: '#E88F82',
    hair: '#874E31',
    hairHi: '#A86746',
    top: '#C8745D',
    topTrim: '#A85C47',
    inner: '#FCF7F0',
    hairStyle: 'long-wave',
    glasses: false,
  },
  leo: {
    bg: '#E9F3EE',
    skin: '#D9A178',
    skinShade: '#BD835A',
    blush: '#CC7161',
    hair: '#212A36',
    hairHi: '#3E4D60',
    top: '#527661',
    topTrim: '#3E5C4B',
    inner: '#F8F4EC',
    hairStyle: 'short-layered',
    glasses: false,
  },
  alex: {
    bg: '#ECEFF8',
    skin: '#ECC29F',
    skinShade: '#D3A27B',
    blush: '#DF8676',
    hair: '#352A25',
    hairHi: '#57463E',
    top: '#56799B',
    topTrim: '#42607E',
    inner: '#FAF7F0',
    hairStyle: 'short-part',
    glasses: false,
  },
  sara: {
    bg: '#F5EFEA',
    skin: '#F2CFB4',
    skinShade: '#DAA988',
    blush: '#E58A7B',
    hair: '#683C28',
    hairHi: '#8B543C',
    top: '#648772',
    topTrim: '#4D6B59',
    inner: '#FBF7F1',
    hairStyle: 'bob-wave',
    glasses: false,
  },
  dan: {
    bg: '#ECF2F4',
    skin: '#A36B4E',
    skinShade: '#855237',
    blush: '#984C42',
    hair: '#211C1B',
    hairHi: '#3D3432',
    top: '#877665',
    topTrim: '#6B5D4E',
    inner: '#F4F6F9',
    hairStyle: 'short-part',
    glasses: false,
    beard: true,
  },
  ben: {
    bg: '#EDF3F7',
    skin: '#E6BA96',
    skinShade: '#CC9B74',
    blush: '#DA8170',
    hair: '#4C382B',
    hairHi: '#6C5241',
    top: '#556F8E',
    topTrim: '#415773',
    inner: '#F8FAFC',
    hairStyle: 'short-part',
    glasses: true,
  },
  miko: {
    bg: '#F2EEF8',
    skin: '#F3D2BA',
    skinShade: '#DCB295',
    blush: '#E68D80',
    hair: '#222028',
    hairHi: '#3F3C4A',
    top: '#6A6598',
    topTrim: '#524E7B',
    inner: '#FAF8FC',
    hairStyle: 'bob-wave',
    glasses: false,
  },
}

const INK = '#263342'

function getChar(who = 'maya') {
  const key = String(who).trim().toLowerCase()
  return CHARACTERS[key] || CHARACTERS.maya
}

function AvatarHairBack({ style, hair }) {
  if (style === 'bob-tucked' || style === 'bob-wave') {
    return (
      <path
        d="M13.6 17c-1.8 6.2-1.5 13.4 1.6 16.5h17.6c3.1-3.1 3.4-10.3 1.6-16.5z"
        fill={hair}
      />
    )
  }
  if (style === 'long-wave') {
    return (
      <path
        d="M13.2 16.8C11 23.8 11.4 31.8 13.4 38h21.2c2-6.2 2.4-14.2.2-21.2z"
        fill={hair}
      />
    )
  }
  if (style === 'curly') {
    return (
      <g fill={hair}>
        <circle cx="15" cy="16.8" r="4.4" />
        <circle cx="33" cy="16.8" r="4.4" />
        <circle cx="17.2" cy="11.8" r="4.7" />
        <circle cx="30.8" cy="11.8" r="4.7" />
        <circle cx="24" cy="9.6" r="5.2" />
      </g>
    )
  }
  return null
}

function AvatarHairFront({ style, hair, hairHi }) {
  if (style === 'curly') {
    return (
      <g>
        <path
          d="M15 19c-.4-4.6 3.2-7.8 9-7.8s9.4 3.2 9 7.8c-1.8-2.8-4.6-3.8-9-3.6-4.4-.2-7.2.8-9 3.6z"
          fill={hair}
        />
        <path
          d="M18.6 11.2a2.6 2.6 0 0 1 4.4-.3m2 0a2.6 2.6 0 0 1 4.4.3"
          fill="none"
          stroke={hairHi}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
    )
  }
  if (style === 'bob-tucked' || style === 'bob-wave' || style === 'long-wave') {
    return (
      <g>
        <path
          d="M14.4 20.8C13.9 13.6 18.1 9.6 24.1 9.6c6.1 0 10 4 9.5 11.2-1.2-4-4.3-6.4-9-6.8-4.3 1.4-7.6 3.3-10.2 6.8z"
          fill={hair}
        />
        <path
          d="M18.6 12.2q5.2-1.6 10.2.3"
          fill="none"
          stroke={hairHi}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </g>
    )
  }
  return (
    <g>
      <path
        d="M14.8 19.8c-.6-6 2.8-10.2 9.3-10.2 6.4 0 9.8 3.9 9 9.8-.8-3.2-3-4.7-5.8-4.9-3.7-.2-7.4 2-10.5 1.5-.9 1-1.5 2.3-2 3.8z"
        fill={hair}
      />
      <path
        d="M19 12.1q5.2-1.5 9.6.4"
        fill="none"
        stroke={hairHi}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </g>
  )
}

export function OhAvatar({ who = 'maya', size = 38, className = '' }) {
  const c = getChar(who)
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={`ohb-avatar ${className}`.trim()}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={`oh-av-${who}`}>
          <circle cx="24" cy="24" r="23.2" />
        </clipPath>
      </defs>
      <circle cx="24" cy="24" r="23.5" fill={c.bg} />
      <g clipPath={`url(#oh-av-${who})`}>
        <AvatarHairBack style={c.hairStyle} hair={c.hair} />
        {/* Shoulders & layered collar */}
        <path
          d="M7.6 48c1.8-9.4 7.7-13.2 13-13.8h6.8c5.3.6 11.2 4.4 13 13.8z"
          fill={c.top}
        />
        <path d="M19.4 34.3Q24 39.2 28.6 34.3L30 48H18z" fill={c.inner} />
        <path
          d="M19.6 34.2l-3.2 4.8 3.1 1.8m8.9-6.6 3.2 4.8-3.1 1.8"
          fill={c.topTrim}
        />
        {/* Neck & soft jaw shadow */}
        <path d="M20.8 28.5L20.3 36c2.4 1.6 5 1.6 7.4 0l-.5-7.5z" fill={c.skin} />
        <path d="M21 29.5q3 3.1 6 0z" fill={c.skinShade} />
        {/* Ears */}
        <ellipse cx="14.9" cy="21.6" rx="1.9" ry="2.7" fill={c.skin} />
        <ellipse cx="33.1" cy="21.6" rx="1.9" ry="2.7" fill={c.skin} />
        {/* Sculpted human head */}
        <path
          d="M15.3 19.2c0-5.7 3.5-8.6 8.7-8.6s8.7 2.9 8.7 8.6c0 6.1-3.2 10.9-8.7 10.9s-8.7-4.8-8.7-10.9z"
          fill={c.skin}
        />
        {c.beard && (
          <path
            d="M16.4 24c.7 3.8 3.8 5.7 7.6 5.7s6.9-1.9 7.6-5.7c-1.4 2.7-4.1 4.1-7.6 4.1s-6.2-1.4-7.6-4.1z"
            fill={c.hair}
            opacity="0.32"
          />
        )}
        {/* Warm cheek blush */}
        <ellipse cx="18.5" cy="23.6" rx="2" ry="1.1" fill={c.blush} opacity="0.28" />
        <ellipse cx="29.5" cy="23.6" rx="2" ry="1.1" fill={c.blush} opacity="0.28" />
        {/* Brows, eyes, nose, warm smile */}
        <path
          d="M18.2 18.2q2.2-1 4.2-.2m3.2.2q2-.8 4.2.2"
          fill="none"
          stroke={c.hair}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="20.3" cy="20.7" r="1.35" fill={INK} />
        <circle cx="27.7" cy="20.7" r="1.35" fill={INK} />
        <circle cx="20.7" cy="20.3" r="0.42" fill="#FFFFFF" />
        <circle cx="28.1" cy="20.3" r="0.42" fill="#FFFFFF" />
        <path
          d="M23.7 21.4c-.3 1.5-.6 2.2.5 2.5"
          fill="none"
          stroke={c.skinShade}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M21.2 25.8q2.9 2.2 5.7-.2"
          fill="none"
          stroke="#5C372B"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {c.glasses && (
          <g fill="none" stroke={INK} strokeWidth="1.15">
            <rect x="16.9" y="18.6" width="6.2" height="4.4" rx="1.6" fill="#FFFFFF" fillOpacity="0.18" />
            <rect x="24.9" y="18.6" width="6.2" height="4.4" rx="1.6" fill="#FFFFFF" fillOpacity="0.18" />
            <path d="M23.1 20.5q.9-.5 1.8 0" />
          </g>
        )}
        <AvatarHairFront style={c.hairStyle} hair={c.hair} hairHi={c.hairHi} />
      </g>
    </svg>
  )
}

/**
 * Expressive 3/4-angled editorial character figure for situational scenes.
 * Built with natural human head-to-shoulder-to-neck proportions, layered collars,
 * articulated sleeves, and warm facial expressions.
 */
function EditorialActor({
  who = 'maya',
  x = 220,
  y = 116,
  facing = 'right',
  mood = 'warm',
  gesture = 'chat',
  prop = null,
  scale = 1,
}) {
  const c = getChar(who)
  const dir = facing === 'right' ? 1 : -1

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Upstage conversational arm (behind torso) */}
      <g transform={`scale(${dir}, 1)`}>
        {gesture === 'wave' ? (
          <g>
            <path
              d="M18 14 C 31 12, 40 -2, 45 -18"
              fill="none"
              stroke={c.topTrim}
              strokeWidth="13.5"
              strokeLinecap="round"
            />
            <ellipse cx="46" cy="-22" rx="5.2" ry="6.2" transform="rotate(14 46 -22)" fill={c.skin} />
            <circle cx="42" cy="-19" r="2.2" fill={c.skin} />
          </g>
        ) : gesture === 'point' ? (
          <g>
            <path
              d="M18 16 C 32 16, 43 9, 54 2"
              fill="none"
              stroke={c.topTrim}
              strokeWidth="13"
              strokeLinecap="round"
            />
            <ellipse cx="58" cy="0.5" rx="6.2" ry="4.3" transform="rotate(-14 58 0.5)" fill={c.skin} />
          </g>
        ) : gesture === 'shiver' ? (
          <path
            d="M16 14 C 26 24, 24 40, 10 42"
            fill="none"
            stroke={c.topTrim}
            strokeWidth="12.5"
            strokeLinecap="round"
          />
        ) : (
          <g>
            <path
              d="M18 16 C 31 22, 40 19, 48 12"
              fill="none"
              stroke={c.topTrim}
              strokeWidth="13"
              strokeLinecap="round"
            />
            <ellipse cx="51.5" cy="10.2" rx="5.8" ry="4.2" transform="rotate(-16 51.5 10.2)" fill={c.skin} />
          </g>
        )}
      </g>

      {/* Back hair volume */}
      <g transform={`translate(${-2.5 * dir}, -23)`}>
        {c.hairStyle === 'long-wave' && (
          <path
            d="M-19 -5 C -24 8, -23 23, -18 32 L 17 32 C 22 23, 22 8, 18 -5 Z"
            fill={c.hair}
          />
        )}
        {(c.hairStyle === 'bob-tucked' || c.hairStyle === 'bob-wave') && (
          <path
            d="M-18 -5 C -21 6, -20 17, -15 22 L 15 22 C 19 17, 20 6, 17 -5 Z"
            fill={c.hair}
          />
        )}
        {c.hairStyle === 'curly' && (
          <g fill={c.hair}>
            <circle cx="-14.5" cy="-4" r="7.2" />
            <circle cx="14.5" cy="-4" r="7.2" />
            <circle cx="-10.5" cy="-13" r="7.8" />
            <circle cx="10.5" cy="-13" r="7.8" />
            <circle cx="0" cy="-16" r="8.5" />
          </g>
        )}
      </g>

      {/* Proportional Sloped Shoulders, Tailored Jacket & Inner Shirt */}
      <g transform={`scale(${dir}, 1)`}>
        <path
          d="M-34 76 L -31 23 C -29 9, -17 1, -1 1 C 16 1, 28 9, 30 23 L 34 76 Z"
          fill={c.top}
        />
        {/* Subtle side lapel & inner crewneck tee */}
        <path d="M-5 2 L 9 2 L 14 42 L -3 42 Z" fill={c.inner} />
        <path
          d="M-6 2 L -14 20 L -3 27 Z M 10 2 L 18 19 L 10 26 Z"
          fill={c.topTrim}
        />
        {/* Soft vertical seam for tailored jacket structure */}
        <path
          d="M-3 27 L -4 76 M 10 26 L 13 76"
          stroke={c.topTrim}
          strokeWidth="1.4"
          opacity="0.55"
        />
      </g>

      {/* Natural short anatomical neck + soft chin shadow */}
      <path d="M-5.8 -8 L -6.6 3.2 C -2.2 6.2, 3.6 6.2, 7.6 3.2 L 6.6 -8 Z" fill={c.skin} />
      <path d="M-5.8 -4.8 Q 0.8 0.5 6.8 -4.8 Z" fill={c.skinShade} />

      {/* 3/4 Turned Sculpted Human Head (tucked naturally above shoulders) */}
      <g transform={`translate(${0.8 * dir}, -21.5) scale(${dir}, 1)`}>
        {/* Back ear with inner contour */}
        <ellipse cx="-15.5" cy="1.8" rx="3.2" ry="4.6" fill={c.skin} />
        <path d="M-15.6 0.2 C -14.4 1.2, -14.4 2.8, -15.6 3.5" fill="none" stroke={c.skinShade} strokeWidth="1.1" strokeLinecap="round" />

        {/* Graceful oval head with defined jaw & chin */}
        <path
          d="M-14.8 -3.8 C -14.8 -14.2, -8 -20, 1 -20 C 10 -20, 16.2 -13.8, 16.2 -3.2 C 16.2 7.2, 10.6 15.2, 1.6 15.4 C -7.4 15.6, -14.8 7.8, -14.8 -3.8 Z"
          fill={c.skin}
        />

        {c.beard && (
          <path
            d="M-11.5 5.5 C -9.6 12.2, -3.8 15.2, 2.2 15.2 C 9 15.2, 13.8 11.6, 15.2 5.4 C 11.8 10, 7.2 11.8, 2 11.8 C -3.8 11.8, -8.6 9.8, -11.5 5.5 Z"
            fill={c.hair}
            opacity="0.28"
          />
        )}

        {/* Warm cheek blush */}
        <ellipse cx="-4.2" cy="4.2" rx="3.2" ry="1.7" fill={c.blush} opacity="0.24" />
        <ellipse cx="11.2" cy="3.9" rx="2.6" ry="1.5" fill={c.blush} opacity="0.22" />

        {/* Expressive tapered eyebrows */}
        {mood === 'unsure' || mood === 'shiver' ? (
          <path
            d="M-6.8 -6.4 Q -2.8 -8.2 1 -5.8 M 6.4 -5.8 Q 9.8 -8 13.4 -6"
            fill="none"
            stroke={c.hair}
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M-7 -6.4 Q -2.8 -8.2 1.2 -6.5 M 6.4 -6.5 Q 10.2 -8.2 13.6 -6.5"
            fill="none"
            stroke={c.hair}
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        )}

        {/* Warm almond eyes with upper lid lash line & catchlight */}
        <path d="M-4.6 -2.8 Q -2 -4.2 0.5 -2.7 M 7.8 -2.7 Q 10.2 -4.1 12.4 -2.8" fill="none" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
        <ellipse cx="-1.9" cy="-1.9" rx="1.65" ry="1.95" fill={INK} />
        <ellipse cx="10.1" cy="-1.9" rx="1.55" ry="1.9" fill={INK} />
        <circle cx="-1.3" cy="-2.5" r="0.6" fill="#FFFFFF" />
        <circle cx="10.6" cy="-2.5" r="0.6" fill="#FFFFFF" />

        {/* Delicate 3/4 nose bridge */}
        <path
          d="M5 -2.2 L 6.9 2.3 C 7.1 3.1, 6.1 3.7, 4.6 3.5"
          fill="none"
          stroke={c.skinShade}
          strokeWidth="1.45"
          strokeLinecap="round"
        />

        {/* Natural expressive mouth */}
        {mood === 'unsure' ? (
          <path
            d="M0.4 8.6 Q 4.8 7.7 8.6 9"
            fill="none"
            stroke="#6A3E31"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        ) : mood === 'shiver' ? (
          <path
            d="M0 8.6 Q 2.4 7.3 4.8 8.6 T 9.4 8.6"
            fill="none"
            stroke="#6A3E31"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        ) : mood === 'laugh' ? (
          <path
            d="M0 7.2 Q 4.8 12.2 9.8 7.2 Z"
            fill="#FFFFFF"
            stroke="#6A3E31"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M0 7.6 Q 4.8 11 9.6 7.2"
            fill="none"
            stroke="#6A3E31"
            strokeWidth="1.85"
            strokeLinecap="round"
          />
        )}

        {/* Lightweight modern glasses */}
        {c.glasses && (
          <g fill="none" stroke={INK} strokeWidth="1.35">
            <rect x="-7.6" y="-5.6" width="10.2" height="6.8" rx="2.4" fill="#FFFFFF" fillOpacity="0.18" />
            <rect x="5.4" y="-5.6" width="9.2" height="6.8" rx="2.4" fill="#FFFFFF" fillOpacity="0.18" />
            <path d="M2.6 -2.4 Q 4 -3.1 5.4 -2.4 M -13.8 -2.8 L -7.6 -2.4" />
          </g>
        )}

        {/* Tailored Front Hairline */}
        {c.hairStyle === 'curly' ? (
          <g>
            <path
              d="M-15.6 -2.2 C -16.4 -14, -9.4 -21.2, 1.2 -21.2 C 11.4 -21.2, 17 -14.6, 15.8 -4.5 C 13.4 -9.8, 8.8 -12.4, 1.8 -12.6 C -5.4 -12.8, -11.4 -9, -15.6 -2.2 Z"
              fill={c.hair}
            />
            <path d="M-8 -15.8 a 3.5 3.5 0 0 1 6 -0.4 m 2.5 0 a 3.5 3.5 0 0 1 5.8 0.5" fill="none" stroke={c.hairHi} strokeWidth="1.5" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <path
              d="M-15.6 -1.8 C -16.5 -14.2, -9.6 -21.4, 1.4 -21.4 C 11.4 -21.4, 17.2 -14.8, 16 -4.4 C 13.8 -10, 9 -12.8, 1.8 -13.2 C -5.2 -11.8, -11.4 -8, -15.6 -1.8 Z"
              fill={c.hair}
            />
            <path
              d="M-8.5 -15.6 Q 1 -18.4 9.6 -15"
              fill="none"
              stroke={c.hairHi}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        )}
      </g>

      {/* Downstage foreground arm + situational hand prop */}
      <g transform={`scale(${dir}, 1)`}>
        {gesture === 'shiver' ? (
          <g>
            <path
              d="M-21 17 C -26 35, -8 42, 11 33"
              fill="none"
              stroke={c.top}
              strokeWidth="13.5"
              strokeLinecap="round"
            />
            <ellipse cx="13.5" cy="32" rx="5.2" ry="4.2" fill={c.skin} />
          </g>
        ) : prop === 'phone' ? (
          <g>
            <path
              d="M-20 18 C -23 38, -4 41, 15 29"
              fill="none"
              stroke={c.top}
              strokeWidth="13.5"
              strokeLinecap="round"
            />
            <rect x="16.5" y="14" width="11" height="19" rx="2.8" transform="rotate(-14 22 23)" fill="#273446" />
            <rect x="18.5" y="16.5" width="7" height="13" rx="1.4" transform="rotate(-14 22 23)" fill="#DCE8FA" />
            <ellipse cx="16.5" cy="28" rx="5.2" ry="4.2" fill={c.skin} />
          </g>
        ) : prop === 'coffee' ? (
          <g>
            <path
              d="M-20 18 C -22 38, -2 41, 16 30"
              fill="none"
              stroke={c.top}
              strokeWidth="13.5"
              strokeLinecap="round"
            />
            <path d="M15.5 16h13l-1.5 17h-10z" fill="#FBF8F3" stroke="#C9B9A6" strokeWidth="1.4" />
            <rect x="14.3" y="13.5" width="15.4" height="3.5" rx="1.5" fill="#5A6E85" />
            <rect x="15.9" y="20.5" width="12.2" height="6.5" fill="#C99A72" />
            <ellipse cx="16.5" cy="29" rx="5.2" ry="4.2" fill={c.skin} />
          </g>
        ) : prop === 'book' ? (
          <g>
            <path
              d="M-20 18 C -21 38, 0 43, 17 33"
              fill="none"
              stroke={c.top}
              strokeWidth="13.5"
              strokeLinecap="round"
            />
            <path d="M13.5 21 L 31.5 16 L 33.5 34 L 15.5 39 Z" fill="#E3976B" stroke="#8C4F32" strokeWidth="1.3" />
            <path d="M15.5 22 L 29.5 18 L 31.5 33 L 17.5 37 Z" fill="#FFFDF8" />
            <ellipse cx="17.5" cy="33" rx="5.2" ry="4.2" fill={c.skin} />
          </g>
        ) : prop === 'spoon' ? (
          <g>
            <path
              d="M-20 18 C -21 36, 0 39, 18 26"
              fill="none"
              stroke={c.top}
              strokeWidth="13.5"
              strokeLinecap="round"
            />
            <path d="M18 25 L 34 18" stroke="#8D99A8" strokeWidth="2.4" strokeLinecap="round" />
            <ellipse cx="36" cy="17" rx="4.5" ry="2.6" transform="rotate(-20 36 17)" fill="#A6B2C2" />
            <ellipse cx="18" cy="26" rx="5.2" ry="4.2" fill={c.skin} />
          </g>
        ) : prop === 'cooler' ? (
          <g>
            <path
              d="M-20 18 C -21 36, -4 44, 13 43"
              fill="none"
              stroke={c.top}
              strokeWidth="13.5"
              strokeLinecap="round"
            />
            <rect x="7" y="37" width="38" height="28" rx="5" fill="#C95A49" />
            <rect x="5" y="33" width="42" height="6" rx="3" fill="#F5F7FA" />
            <ellipse cx="14" cy="42" rx="5.2" ry="4.2" fill={c.skin} />
          </g>
        ) : (
          <g>
            <path
              d="M-20 18 C -23 38, -4 44, 14 36"
              fill="none"
              stroke={c.top}
              strokeWidth="13.5"
              strokeLinecap="round"
            />
            <ellipse cx="17" cy="35.5" rx="5.5" ry="4.2" fill={c.skin} />
          </g>
        )}
      </g>
    </g>
  )
}

function PottedLeafPlant({ x = 84, y = 186, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path d="M-16 -32h32l-4 32h-24z" fill="#C99673" />
      <rect x="-18" y="-36" width="36" height="6" rx="3" fill="#B88360" />
      <path d="M0 -36 C -4 -56, -20 -68, -26 -82 C -10 -78, -2 -62, 0 -36 Z" fill="#5D8C64" />
      <path d="M0 -36 C 4 -60, 20 -74, 28 -86 C 14 -72, 6 -56, 0 -36 Z" fill="#4B7852" />
      <path d="M0 -36 C -2 -64, 4 -84, 0 -98 C 10 -82, 8 -58, 0 -36 Z" fill="#6D9E73" />
    </g>
  )
}

export function OhToneSwitchArt({ setback, animated }) {
  const palette = setback
    ? { room:'#e6e8f4', border:'#6b6782', light:'#f0edf8', ground:'#d6d9ea', mark:'#9c5146' }
    : { room:'#e6efe7', border:'#5a7467', light:'#fbf5df', ground:'#d4e4d9', mark:'#2c7963' }
  return (
    <svg viewBox="0 0 474 206" className="ohb-tone-art" data-animate={animated || undefined}
      aria-hidden="true" focusable="false">
      <rect width="474" height="206" fill={palette.room} />
      <path d="M0 154q99-6 208 5t266-5v52H0Z" fill={palette.ground}/>
      <rect x="58" y="30" width="97" height="89" rx="2" fill={palette.light} stroke={palette.border} strokeWidth="2" />
      <path d="M59 79h95m-48-48v86M49 120h117" fill="none" stroke={palette.border} strokeWidth="2" strokeLinecap="round" />
      <path d="M64 73q10-24 22 0l3-10q7-8 13 10m11 3q14-26 24-6l9-9" fill="none"
        stroke={palette.border} opacity=".45" strokeWidth="1.6" />
      <path d="M237 0v28m-20 19 6-17q14-5 27 0l8 17Z" fill="#e9ad55" stroke="#735642" strokeWidth="1.7"/>
      <path d="M223 47q14 8 32 0" fill="none" stroke="#735642" strokeWidth="1.7"/>
      <circle cx="394" cy="45" r="17" fill="#f9f2e4" stroke={palette.border} strokeWidth="1.6" />
      <path d="M394 35v11l7 3" stroke={palette.border} strokeWidth="2" fill="none" strokeLinecap="round"/>
      <g className="ohb-tone-person">
        <EditorialActor who="maya" x={135} y={115} facing="right" mood={setback ? 'unsure' : 'warm'} gesture="chat" scale={1.2} />
      </g>
      <g className="ohb-tone-reaction" style={{transformOrigin:'337px 126px'}}>
        <EditorialActor who="leo" x={345} y={117} facing="left" mood={setback ? 'unsure' : 'laugh'}
          gesture={setback ? 'chat' : 'point'} scale={1.22} />
      </g>
      <path d="M178 157h120l-6 5H183Zm14 5h5l-2 30h-6Zm86 0h5l4 30h-6Z" fill="#7b654e" />
      <path d="M194 152h25l-3 8h-16z" fill="#faf0db"/>
      <path d="M258 152h25l-3 8h-16z" fill="#faf0db"/>
      <g className="ohb-tone-ticket">
        <path d="M211 85l53-5 2 12q-10 4 2 10l1 11-54 6-1-11q9-5-1-10Z"
          fill="#fff8e8" stroke={palette.border} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M222 94l10-1m-9 7 11-1m-11 7 11-1" stroke={palette.border} strokeWidth="1.3" strokeLinecap="round"/>
        <path d={setback ? 'M246 92l10 10m-1-12-8 13' : 'M243 99l5 4 9-11'} fill="none"
          stroke={palette.mark} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <path className="ohb-tone-trace" pathLength="1" d={setback ? 'M329 64q17 2 31 0l10 1' : 'M326 73q17-2 29-15l12-8'}
        fill="none" stroke={palette.mark} strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  )
}

export function OhSceneArt({ scene = 'start' }) {
  switch (scene) {
    /* Open breezy window in conference room: Maya chilly, colleague offering to shut window */
    case 'start':
    case 'moment-01':
    case 'ch05': {
      const left = scene === 'ch05' ? 'emma' : 'maya'
      const right = scene === 'ch05' ? 'ben' : 'you'
      return (
        <svg viewBox="0 0 680 204" className="ohb-scene-svg" aria-hidden="true">
          <rect width="680" height="204" rx="16" fill="#ECF1F8" />
          <rect x="0" y="168" width="680" height="36" fill="#DFE6F0" />
          {/* Tall sliding architectural window with open sash & cool breeze */}
          <rect x="236" y="18" width="208" height="122" rx="10" fill="#CFE2F7" stroke="#FFFFFF" strokeWidth="6" />
          <rect x="242" y="24" width="96" height="110" fill="#E3EFFC" stroke="#FFFFFF" strokeWidth="4" />
          <line x1="340" y1="18" x2="340" y2="140" stroke="#FFFFFF" strokeWidth="5" />
          <g stroke="#5F90D9" strokeWidth="2.3" strokeLinecap="round" fill="none" opacity="0.82">
            <path d="M356 54c-24-8-44 8-70 2" />
            <path d="M378 78c-28-8-48 8-78 3" />
            <path d="M362 102c-22-7-40 7-64 2" />
          </g>
          <PottedLeafPlant x={82} y={194} scale={0.92} />
          {/* Standing/leaning conversational blocking right beside the breezy window */}
          <EditorialActor who={left} x={236} y={128} facing="right" mood="shiver" gesture="shiver" />
          <EditorialActor who={right} x={442} y={128} facing="left" mood="warm" gesture="point" />
        </svg>
      )
    }

    /* Sunny outdoor walkway: coworker inviting while friend checks calendar on phone */
    case 'moment-02':
      return (
        <svg viewBox="0 0 680 204" className="ohb-scene-svg" aria-hidden="true">
          <rect width="680" height="204" rx="16" fill="#E9F3ED" />
          <ellipse cx="340" cy="186" rx="390" ry="44" fill="#D2E4D7" />
          {/* Layered sunlit courtyard trees */}
          <g>
            <rect x="92" y="102" width="11" height="72" rx="4" fill="#8C6D53" />
            <circle cx="97" cy="78" r="36" fill="#9EC7A7" />
            <circle cx="118" cy="92" r="26" fill="#88B692" />
            <rect x="576" y="106" width="11" height="68" rx="4" fill="#8C6D53" />
            <circle cx="582" cy="80" r="35" fill="#9EC7A7" />
            <circle cx="560" cy="92" r="25" fill="#88B692" />
          </g>
          <EditorialActor who="emma" x={252} y={130} facing="right" mood="warm" gesture="chat" prop="coffee" />
          <EditorialActor who="sam" x={426} y={130} facing="left" mood="unsure" gesture="chat" prop="phone" />
        </svg>
      )

    /* Standing side-by-side reviewing presentation slide deck on wall display before client call */
    case 'moment-03':
      return (
        <svg viewBox="0 0 680 204" className="ohb-scene-svg" aria-hidden="true">
          <rect width="680" height="204" rx="16" fill="#ECF0F6" />
          <rect x="0" y="170" width="680" height="34" fill="#DDE4EE" />
          {/* Wall presentation screen with missing budget slide slot */}
          <rect x="242" y="22" width="196" height="114" rx="10" fill="#344256" />
          <rect x="250" y="30" width="180" height="98" rx="6" fill="#F8FAFE" />
          <rect x="266" y="44" width="76" height="8" rx="4" fill="#5276B8" />
          <rect x="266" y="60" width="54" height="6" rx="3" fill="#C8D4E8" />
          <rect x="266" y="76" width="64" height="36" rx="5" fill="#E6EEF9" />
          <rect x="342" y="76" width="72" height="36" rx="5" fill="#FFF4E5" stroke="#E09F5A" strokeWidth="2" strokeDasharray="5 4" />
          <text x="378" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="#B86B23">Budget?</text>
          <EditorialActor who="maya" x={210} y={130} facing="right" mood="warm" gesture="point" />
          <EditorialActor who="leo" x={468} y={130} facing="left" mood="warm" gesture="chat" />
        </svg>
      )

    /* Warm home kitchen island: tasting a friend's experimental homemade soup */
    case 'moment-04':
      return (
        <svg viewBox="0 0 680 204" className="ohb-scene-svg" aria-hidden="true">
          <rect width="680" height="204" rx="16" fill="#F6EFE6" />
          {/* Pendant warm kitchen light & shelf */}
          <line x1="340" y1="0" x2="340" y2="34" stroke="#8C735D" strokeWidth="2.5" />
          <path d="M312 48c4-16 52-16 56 0z" fill="#E2A45B" />
          <rect x="94" y="54" width="110" height="7" rx="3.5" fill="#D5BE9F" />
          <rect x="112" y="34" width="18" height="20" rx="4" fill="#88A894" />
          <rect x="138" y="38" width="22" height="16" rx="4" fill="#D4886A" />
          <EditorialActor who="ben" x={236} y={126} facing="right" mood="unsure" prop="spoon" />
          <EditorialActor who="sara" x={446} y={126} facing="left" mood="warm" gesture="chat" />
          {/* Kitchen counter island in foreground with steaming soup pot & bowls */}
          <rect x="148" y="162" width="384" height="42" rx="8" fill="#D8C3AB" />
          <rect x="140" y="154" width="400" height="12" rx="6" fill="#FBF8F3" />
          <rect x="312" y="130" width="56" height="24" rx="6" fill="#C9644A" />
          <rect x="306" y="126" width="68" height="6" rx="3" fill="#A94C35" />
          <path d="M328 118c0-6 5-6 5-12m14 12c0-6 5-6 5-12" fill="none" stroke="#C9B7A3" strokeWidth="2" strokeLinecap="round" />
          <path d="M254 143h32c0 8-6 11-16 11s-16-3-16-11z" fill="#E8A45C" />
        </svg>
      )

    /* Foundation 02 - How conversations move: casual standing elevator/coffee-lobby chat! */
    case 'foundation-02':
      return (
        <svg viewBox="0 0 680 204" className="ohb-scene-svg" aria-hidden="true">
          <rect width="680" height="204" rx="16" fill="#F2EDE4" />
          <rect x="0" y="172" width="680" height="32" fill="#E2D8CA" />
          {/* Architectural elevator doors & floor indicator in background */}
          <rect x="272" y="24" width="136" height="148" rx="6" fill="#8C7E6E" />
          <rect x="280" y="32" width="57" height="140" fill="#B8AC9C" />
          <rect x="343" y="32" width="57" height="140" fill="#B8AC9C" />
          <rect x="322" y="12" width="36" height="8" rx="4" fill="#F4C26B" />
          <PottedLeafPlant x={568} y={188} scale={0.95} />
          {/* Two people chatting naturally while waiting/stepping out with coffee */}
          <EditorialActor who="you" x={236} y={130} facing="right" mood="warm" prop="coffee" />
          <EditorialActor who="maya" x={436} y={130} facing="left" mood="warm" gesture="wave" />
        </svg>
      )

    /* Ch 01: Maya & Leo comparing a cozy Saturday cafe spot */
    case 'ch01':
      return (
        <svg viewBox="0 0 680 204" className="ohb-scene-svg" aria-hidden="true">
          <rect width="680" height="204" rx="16" fill="#F5EDE2" />
          {/* Arched sunlit cafe window + hanging greenery */}
          <path d="M266 142V66a74 74 0 0 1 148 0v76z" fill="#DCEBFA" stroke="#FFFFFF" strokeWidth="6" />
          <line x1="340" y1="12" x2="340" y2="142" stroke="#FFFFFF" strokeWidth="4" />
          <PottedLeafPlant x={102} y={190} scale={0.92} />
          <EditorialActor who="maya" x={238} y={130} facing="right" mood="warm" gesture="chat" />
          <EditorialActor who="leo" x={442} y={130} facing="left" mood="warm" gesture="chat" />
          {/* Round bistro table between them with ceramic coffee cups */}
          <ellipse cx="340" cy="166" rx="74" ry="11" fill="#C49468" />
          <rect x="333" y="175" width="14" height="29" fill="#6E523B" />
          <rect x="304" y="148" width="18" height="15" rx="3.5" fill="#FFFFFF" stroke="#D2C5B4" strokeWidth="1.6" />
          <rect x="358" y="148" width="18" height="15" rx="3.5" fill="#FFFFFF" stroke="#D2C5B4" strokeWidth="1.6" />
        </svg>
      )

    /* Ch 02: Emma & Sam stepping onto the street for ramen lunch after canceled Friday meeting */
    case 'ch02':
      return (
        <svg viewBox="0 0 680 204" className="ohb-scene-svg" aria-hidden="true">
          <rect width="680" height="204" rx="16" fill="#E6F1F8" />
          <rect x="0" y="168" width="680" height="36" fill="#D7D2C8" />
          {/* City street buildings + warm Oak Street Ramen awning & noren curtain */}
          <rect x="54" y="30" width="140" height="138" rx="6" fill="#DCE5EE" />
          <g fill="#C6D4E3">
            <rect x="74" y="48" width="28" height="34" rx="3" />
            <rect x="114" y="48" width="28" height="34" rx="3" />
            <rect x="74" y="96" width="28" height="34" rx="3" />
            <rect x="114" y="96" width="28" height="34" rx="3" />
          </g>
          <rect x="472" y="38" width="156" height="130" rx="6" fill="#F2E4D4" />
          <text x="550" y="72" textAnchor="middle" fontSize="11" fontWeight="750" letterSpacing="1.6" fill="#8C4B38">OAK ST · RAMEN</text>
          <path d="M464 84h172l-10 18H474z" fill="#C85D46" />
          <rect x="506" y="108" width="88" height="60" rx="4" fill="#FCEFD9" />
          {/* Traditional split noren curtain panels */}
          <rect x="510" y="106" width="24" height="22" rx="2" fill="#B84B36" />
          <rect x="538" y="106" width="24" height="22" rx="2" fill="#B84B36" />
          <rect x="566" y="106" width="24" height="22" rx="2" fill="#B84B36" />
          <circle cx="486" cy="118" r="10" fill="#E47A56" />
          <EditorialActor who="emma" x={252} y={130} facing="right" mood="warm" gesture="chat" />
          <EditorialActor who="sam" x={418} y={130} facing="left" mood="laugh" gesture="wave" />
        </svg>
      )

    /* Ch 03: Alex & Sara walking out of a late-night comedy club under marquee lights */
    case 'ch03':
      return (
        <svg viewBox="0 0 680 204" className="ohb-scene-svg" aria-hidden="true">
          <rect width="680" height="204" rx="16" fill="#232B3E" />
          <rect x="0" y="170" width="680" height="34" fill="#393F4F" />
          {/* Glowing late-night comedy club marquee & warm stage mic window */}
          <rect x="234" y="24" width="212" height="52" rx="10" fill="#3B2D4A" stroke="#F4C26B" strokeWidth="2.5" />
          <text x="340" y="55" textAnchor="middle" fontSize="15" fontWeight="800" letterSpacing="2" fill="#FFE3A3">COMEDY LIVE</text>
          <circle cx="114" cy="54" r="18" fill="#FFD98E" opacity="0.22" />
          <circle cx="114" cy="54" r="7" fill="#FFE6B0" />
          <rect x="111" y="61" width="6" height="109" fill="#4B5368" />
          <EditorialActor who="alex" x={246} y={130} facing="right" mood="laugh" gesture="chat" />
          <EditorialActor who="sara" x={434} y={130} facing="left" mood="laugh" gesture="chat" />
        </svg>
      )

    /* Ch 04: Maya wrapping up an executive client call & turning to desk neighbor Dan */
    case 'ch04':
      return (
        <svg viewBox="0 0 680 204" className="ohb-scene-svg" aria-hidden="true">
          <rect width="680" height="204" rx="16" fill="#EBF0F6" />
          <rect x="0" y="170" width="680" height="34" fill="#DCE3EC" />
          {/* Clean glass studio partition + Maya's side desk workstation, Dan standing nearby with mug */}
          <rect x="74" y="28" width="164" height="98" rx="8" fill="#DCE8F6" stroke="#FFFFFF" strokeWidth="5" />
          <rect x="118" y="106" width="68" height="44" rx="5" fill="#4D5E73" />
          <rect x="92" y="150" width="140" height="10" rx="5" fill="#C49A72" />
          <PottedLeafPlant x={586} y={188} scale={0.9} />
          <EditorialActor who="maya" x={256} y={130} facing="right" mood="warm" gesture="chat" />
          <EditorialActor who="dan" x={438} y={128} facing="left" mood="warm" prop="coffee" />
        </svg>
      )

    /* Ch 06: Maya telling Sam about a new Thai spot on Oak Street at an espresso bar */
    case 'ch06':
      return (
        <svg viewBox="0 0 680 204" className="ohb-scene-svg" aria-hidden="true">
          <rect width="680" height="204" rx="16" fill="#F5EFE6" />
          {/* Warm cafe menu board & espresso machine in background */}
          <rect x="262" y="24" width="156" height="68" rx="8" fill="#36433E" />
          <line x1="282" y1="44" x2="348" y2="44" stroke="#E5DEC9" strokeWidth="4" strokeLinecap="round" />
          <line x1="282" y1="60" x2="392" y2="60" stroke="#B7C6BE" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="282" y1="74" x2="368" y2="74" stroke="#B7C6BE" strokeWidth="3.5" strokeLinecap="round" />
          <EditorialActor who="maya" x={246} y={130} facing="right" mood="warm" prop="coffee" />
          <EditorialActor who="sam" x={436} y={130} facing="left" mood="warm" gesture="chat" />
        </svg>
      )

    /* Ch 07: Alex arriving at the lobby soaked from a sudden downpour, Emma offering hot coffee */
    case 'ch07':
      return (
        <svg viewBox="0 0 680 204" className="ohb-scene-svg" aria-hidden="true">
          <rect width="680" height="204" rx="16" fill="#E3ECF5" />
          <rect x="0" y="170" width="680" height="34" fill="#D3DDE8" />
          {/* Tall lobby glass doors showing heavy slanting rain outside */}
          <rect x="218" y="16" width="244" height="154" rx="8" fill="#C2D6EC" stroke="#F8FAFD" strokeWidth="6" />
          <line x1="340" y1="16" x2="340" y2="170" stroke="#F8FAFD" strokeWidth="5" />
          <g stroke="#5B83B8" strokeWidth="2.2" strokeLinecap="round" opacity="0.65">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <line key={i} x1={242 + i * 25} y1={28 + (i % 3) * 26} x2={228 + i * 25} y2={62 + (i % 3) * 26} />
            ))}
          </g>
          <EditorialActor who="emma" x={238} y={130} facing="right" mood="warm" prop="coffee" />
          <EditorialActor who="alex" x={442} y={130} facing="left" mood="laugh" gesture="shiver" />
          {/* Water droplets around soaked Alex */}
          <g fill="#5E92D6">
            <circle cx="486" cy="108" r="2.6" />
            <circle cx="496" cy="124" r="2.2" />
            <circle cx="402" cy="116" r="2.4" />
          </g>
        </svg>
      )

    /* Ch 08: Dan & Sara testing a fast-loading demo right before launch */
    case 'ch08':
      return (
        <svg viewBox="0 0 680 204" className="ohb-scene-svg" aria-hidden="true">
          <rect width="680" height="204" rx="16" fill="#EEF0F8" />
          <rect x="0" y="170" width="680" height="34" fill="#DFE3F0" />
          {/* Launch dashboard display showing green 0.5s auto-saved badge */}
          <rect x="248" y="22" width="184" height="106" rx="10" fill="#2E3B4E" />
          <rect x="256" y="30" width="168" height="90" rx="6" fill="#F7FAFF" />
          <rect x="274" y="48" width="132" height="18" rx="9" fill="#DCF2E5" />
          <circle cx="286" cy="57" r="5" fill="#2B8A57" />
          <rect x="298" y="54" width="88" height="6" rx="3" fill="#2B8A57" />
          <rect x="274" y="78" width="96" height="8" rx="4" fill="#CBD7EA" />
          <rect x="274" y="94" width="72" height="8" rx="4" fill="#DDE5F2" />
          <EditorialActor who="dan" x={224} y={130} facing="right" mood="warm" gesture="wave" />
          <EditorialActor who="sara" x={456} y={130} facing="left" mood="laugh" gesture="point" />
        </svg>
      )

    /* Ch 09: Leo & Maya strolling/chatting in the park after a busy project week */
    case 'ch09':
      return (
        <svg viewBox="0 0 680 204" className="ohb-scene-svg" aria-hidden="true">
          <rect width="680" height="204" rx="16" fill="#E6F3EC" />
          <path d="M0 156 Q 340 132 680 158 L 680 204 L 0 204 Z" fill="#C7E0CE" />
          <path d="M140 204 Q 340 162 540 204 Z" fill="#E6DEC8" />
          {/* Park trees & distant skyline */}
          <g fill="#CFE0D6">
            <rect x="296" y="88" width="22" height="62" rx="2" />
            <rect x="324" y="72" width="26" height="78" rx="2" />
            <rect x="356" y="96" width="20" height="54" rx="2" />
          </g>
          <rect x="96" y="102" width="12" height="66" rx="4" fill="#85674E" />
          <circle cx="102" cy="76" r="38" fill="#8EC09B" />
          <rect x="572" y="104" width="12" height="64" rx="4" fill="#85674E" />
          <circle cx="578" cy="78" r="36" fill="#8EC09B" />
          <EditorialActor who="leo" x={252} y={132} facing="right" mood="warm" gesture="chat" />
          <EditorialActor who="maya" x={428} y={132} facing="left" mood="warm" prop="coffee" />
        </svg>
      )

    /* Ch 10: Sam (Chicago, carrying cooler of pop) & Emma (Atlanta, sliders) at backyard cookout */
    case 'ch10':
      return (
        <svg viewBox="0 0 680 204" className="ohb-scene-svg" aria-hidden="true">
          <rect width="680" height="204" rx="16" fill="#F5EFE2" />
          <rect x="0" y="168" width="680" height="36" fill="#D5E2C8" />
          {/* Backyard patio festoon string lights */}
          <path d="M40 28 Q 340 62 640 26" fill="none" stroke="#6E655C" strokeWidth="2" />
          {[110, 200, 290, 380, 470, 560].map((bx, i) => (
            <circle key={bx} cx={bx} cy={35 + (i === 2 || i === 3 ? 10 : i === 1 || i === 4 ? 6 : 0)} r="5.5" fill="#FFD479" />
          ))}
          {/* Backyard picnic side table with slider platter */}
          <rect x="82" y="148" width="112" height="10" rx="5" fill="#B8895E" />
          <ellipse cx="138" cy="144" rx="34" ry="6" fill="#FFFFFF" />
          <circle cx="124" cy="140" r="7" fill="#C98349" />
          <circle cx="138" cy="140" r="7" fill="#C98349" />
          <circle cx="152" cy="140" r="7" fill="#C98349" />
          <EditorialActor who="emma" x={244} y={128} facing="right" mood="laugh" gesture="wave" />
          <EditorialActor who="sam" x={432} y={128} facing="left" mood="warm" prop="cooler" />
        </svg>
      )

    /* Ch 11: Alex checking in with Sara across a neighborhood clinic reception counter */
    case 'ch11':
      return (
        <svg viewBox="0 0 680 204" className="ohb-scene-svg" aria-hidden="true">
          <rect width="680" height="204" rx="16" fill="#EAF4F0" />
          {/* Clinic wall cross emblem & check-in signage */}
          <rect x="308" y="22" width="64" height="64" rx="14" fill="#FFFFFF" stroke="#CBE2D6" strokeWidth="2.5" />
          <rect x="334" y="36" width="12" height="36" rx="3.5" fill="#2F855A" />
          <rect x="322" y="48" width="36" height="12" rx="3.5" fill="#2F855A" />
          <PottedLeafPlant x={586} y={192} scale={0.88} />
          {/* Sara behind reception counter on left, Alex checking in on right */}
          <EditorialActor who="sara" x={232} y={126} facing="right" mood="warm" gesture="chat" />
          <EditorialActor who="alex" x={448} y={128} facing="left" mood="warm" gesture="chat" />
          {/* Reception desk counter separating staff side & patient check-in */}
          <rect x="136" y="156" width="214" height="48" rx="6" fill="#CFE2D8" />
          <rect x="130" y="148" width="226" height="11" rx="5.5" fill="#FFFFFF" />
        </svg>
      )

    /* Ch 12: Ben & Maya taking an afternoon digital-detox break on a shared wooden park bench */
    case 'ch12':
      return (
        <svg viewBox="0 0 680 204" className="ohb-scene-svg" aria-hidden="true">
          <rect width="680" height="204" rx="16" fill="#ECF2EC" />
          <rect x="0" y="172" width="680" height="32" fill="#D5E2D4" />
          {/* Park trees & wooden slatted park bench back */}
          <circle cx="96" cy="64" r="42" fill="#A6CCA9" />
          <rect x="91" y="98" width="10" height="74" fill="#8B6C52" />
          <circle cx="586" cy="68" r="38" fill="#A6CCA9" />
          <rect x="581" y="98" width="10" height="74" fill="#8B6C52" />
          <rect x="164" y="116" width="352" height="11" rx="5" fill="#B98B63" />
          <rect x="164" y="133" width="352" height="11" rx="5" fill="#B98B63" />
          <rect x="192" y="114" width="10" height="62" fill="#6F533D" />
          <rect x="478" y="114" width="10" height="62" fill="#6F533D" />
          <EditorialActor who="ben" x={248} y={128} facing="right" mood="warm" gesture="chat" />
          <EditorialActor who="maya" x={432} y={128} facing="left" mood="warm" prop="book" />
        </svg>
      )

    /* Ch 13: Emma checking in gently with Leo at evening dinner when his voice sounds flat */
    case 'ch13':
    default:
      return (
        <svg viewBox="0 0 680 204" className="ohb-scene-svg" aria-hidden="true">
          <rect width="680" height="204" rx="16" fill="#F4ECE2" />
          {/* Warm evening restaurant pendant glow + subtle moving-box thought cue */}
          <line x1="340" y1="0" x2="340" y2="34" stroke="#8E755F" strokeWidth="2.2" />
          <path d="M312 48c6-16 50-16 56 0z" fill="#D99B58" />
          <circle cx="340" cy="54" r="24" fill="#FFE6B3" opacity="0.38" />
          {/* Subtle flat-pitch wave between Leo and Emma */}
          <path d="M314 114 L 368 116" stroke="#9AA5B5" strokeWidth="2.4" strokeDasharray="5 4" strokeLinecap="round" />
          <EditorialActor who="emma" x={238} y={130} facing="right" mood="warm" gesture="chat" />
          <EditorialActor who="leo" x={442} y={130} facing="left" mood="unsure" gesture="shiver" />
          {/* Warm bistro dinner table */}
          <ellipse cx="340" cy="172" rx="88" ry="12" fill="#B98B62" />
          <rect x="333" y="182" width="14" height="22" fill="#6D5039" />
          <rect x="334" y="152" width="12" height="16" rx="4" fill="#FFE3A6" />
        </svg>
      )
  }
}

export function OhRefIcon({ index = 0 }) {
  const stroke = '#3558B0'
  const icons = [
    // 0: Football
    <g key="0"><ellipse cx="12" cy="12" rx="8" ry="5" transform="rotate(-32 12 12)" fill="#C97A42" /><path d="M9.5 14.5l5-5M10.5 10.5l3 3" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" /></g>,
    // 1: Quarterback playbook
    <g key="1"><rect x="4" y="4" width="16" height="16" rx="3" fill="#EEF3FF" stroke={stroke} strokeWidth="1.6" /><circle cx="9" cy="14" r="2" fill={stroke} /><path d="M11 12l4-4m0 0h-3m3 0v3" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></g>,
    // 2: Goalposts
    <g key="2"><path d="M7 5v7h10V5M12 12v7M9 19h6" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></g>,
    // 3: Baseball
    <g key="3"><circle cx="12" cy="12" r="8" fill="#FFFFFF" stroke="#C8524A" strokeWidth="1.6" /><path d="M7.5 6.5c2 3 2 8 0 11M16.5 6.5c-2 3-2 8 0 11" fill="none" stroke="#C8524A" strokeWidth="1.4" strokeLinecap="round" /></g>,
    // 4: Shark fin
    <g key="4"><path d="M4 16c4-1 7-6 8-11 2 4 4 8 8 11H4z" fill="#4D79C2" /><path d="M3 18h18" stroke="#9CB6E4" strokeWidth="1.8" strokeLinecap="round" /></g>,
    // 5: Clock / Groundhog loop
    <g key="5"><circle cx="12" cy="12" r="8" fill="none" stroke={stroke} strokeWidth="1.8" /><path d="M12 7v5l3 2" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" /></g>,
    // 6: Gas lamp
    <g key="6"><path d="M9 18h6M10 15h4l1-5a4 4 0 1 0-6 0l1 5z" fill="#FBEAC7" stroke="#A66A1A" strokeWidth="1.6" strokeLinejoin="round" /></g>,
    // 7: Document / -gate
    <g key="7"><rect x="5" y="4" width="14" height="16" rx="2.5" fill="#EEF3FF" stroke={stroke} strokeWidth="1.6" /><path d="M8 9h8M8 13h8M8 16.5h5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" /></g>,
    // 8: Cup / Kool-Aid
    <g key="8"><path d="M7 8h10l-1.3 11H8.3L7 8z" fill="#F7D8DF" stroke="#B44D63" strokeWidth="1.6" strokeLinejoin="round" /><path d="M14 4l-1.5 4" stroke="#B44D63" strokeWidth="1.6" strokeLinecap="round" /></g>,
    // 9: Book / Catch-22
    <g key="9"><path d="M4 6a2 2 0 0 1 2-2h5v15H6a2 2 0 0 0-2 2V6zM20 6a2 2 0 0 0-2-2h-5v15h5a2 2 0 0 1 2 2V6z" fill="#EEF3FF" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" /></g>,
    // 10: Eye / Big Brother
    <g key="10"><path d="M3 12s3.5-5.5 9-5.5 9 5.5 9 5.5-3.5 5.5-9 5.5S3 12 3 12z" fill="#EEF3FF" stroke={stroke} strokeWidth="1.6" /><circle cx="12" cy="12" r="2.7" fill={stroke} /></g>,
    // 11: ID Card / DMV
    <g key="11"><rect x="3.5" y="6" width="17" height="12" rx="2.5" fill="#EEF3FF" stroke={stroke} strokeWidth="1.6" /><circle cx="8.5" cy="11.5" r="2" fill={stroke} /><path d="M13 10h4.5M13 13.5h3.5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" /></g>,
    // 12: Music note / Rent-free
    <g key="12"><path d="M10 17V7l8-2v10" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /><circle cx="8" cy="17" r="2.3" fill={stroke} /><circle cx="16" cy="15" r="2.3" fill={stroke} /></g>,
  ]
  return (
    <span className="ohb-icon-tile" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="22" height="22">
        {icons[index % icons.length]}
      </svg>
    </span>
  )
}

export function OhDomainIcon({ id }) {
  const stroke = '#3558B0'
  return (
    <span className="ohb-icon-tile ohb-icon-tile-lg" aria-hidden="true">
      <svg viewBox="0 0 28 28" width="24" height="24">
        {id === 'tech' && (
          <g>
            <rect x="4" y="6" width="20" height="13" rx="2.5" fill="#DCE6FA" stroke={stroke} strokeWidth="1.8" />
            <path d="M2 21h24" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          </g>
        )}
        {id === 'health' && (
          <g>
            <rect x="4" y="4" width="20" height="20" rx="5" fill="#E3F4EA" />
            <rect x="12" y="8" width="4" height="12" rx="1.5" fill="#2A7B55" />
            <rect x="8" y="12" width="12" height="4" rx="1.5" fill="#2A7B55" />
          </g>
        )}
        {id === 'kitchen' && (
          <g>
            <path d="M5 18a9 9 0 0 1 18 0H5z" fill="#E2EAF8" stroke={stroke} strokeWidth="1.7" />
            <path d="M3 20.5h22M14 6.5v2.5" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" />
          </g>
        )}
        {id === 'gaming' && (
          <g>
            <rect x="4" y="9" width="20" height="11" rx="5" fill="#E4E8FA" stroke="#4B56A8" strokeWidth="1.7" />
            <path d="M9.5 12.5v4M7.5 14.5h4" stroke="#4B56A8" strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="17.5" cy="13.5" r="1.2" fill="#4B56A8" />
            <circle cx="20" cy="15.5" r="1.2" fill="#4B56A8" />
          </g>
        )}
        {id === 'academic' && (
          <g>
            <path d="M14 6 3 11.5 14 17l11-5.5L14 6z" fill="#DCE6FA" stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M7.5 14v5c0 1.6 3 3 6.5 3s6.5-1.4 6.5-3v-5" fill="none" stroke={stroke} strokeWidth="1.7" />
          </g>
        )}
      </svg>
    </span>
  )
}

export function OhPatternDiagram({ chapterNum, onSpeak }) {
  switch (chapterNum) {
    case 1:
      return (
        <div className="ohb-pattern-box">
          <div className="ohb-flow-4">
            {[
              ['01', 'Small group'],
              ['02', 'Subculture'],
              ['03', 'Media'],
              ['04', 'Mainstream'],
            ].map(([n, label], idx) => (
              <div key={n} className="ohb-flow-step-wrap">
                <div className="ohb-flow-pill is-mint">
                  <span>{n}</span>
                  <strong>{label}</strong>
                </div>
                {idx < 3 && <span className="ohb-flow-arrow" aria-hidden="true">→</span>}
              </div>
            ))}
          </div>
          <p className="ohb-pattern-center">
            <strong>cool → durable / on fleek → less current</strong>
          </p>
        </div>
      )

    case 2:
      return (
        <div className="ohb-pattern-box">
          <div className="ohb-tier-bars">
            <div className="ohb-tier-row is-mint">
              <strong>Everyday casual</strong>
              <span>cool · vibe · no worries</span>
            </div>
            <div className="ohb-tier-row is-sand ohb-tier-indent-1">
              <strong>Peer slang</strong>
              <span>mid · no cap · bet</span>
            </div>
            <div className="ohb-tier-row is-blush ohb-tier-indent-2">
              <strong>Fast-moving slang</strong>
              <span>rizz · cooked · delulu</span>
            </div>
          </div>
        </div>
      )

    case 3:
      return (
        <div className="ohb-pattern-box">
          <div className="ohb-action-3">
            <div className="ohb-action-col">
              <div className="ohb-action-bubble is-mint">“Fucking great.”</div>
              <strong className="is-mint-ink">PRAISE</strong>
              <span>emphasis</span>
            </div>
            <div className="ohb-action-col">
              <div className="ohb-action-bubble is-sand">“Oh fuck!”</div>
              <strong className="is-mint-ink">SHOCK</strong>
              <span>release</span>
            </div>
            <div className="ohb-action-col">
              <div className="ohb-action-bubble is-blush">“Fuck you.”</div>
              <strong className="is-blush-ink">ATTACK</strong>
              <span>directed insult</span>
            </div>
          </div>
        </div>
      )

    case 4:
      return (
        <div className="ohb-pattern-box">
          <div className="ohb-dials-3">
            {[
              ['POWER', 'equal', 'higher status', '62%'],
              ['DISTANCE', 'familiar', 'stranger', '76%'],
              ['SOLIDARITY', 'low', 'high', '40%'],
            ].map(([name, lo, hi, pos]) => (
              <div key={name} className="ohb-dial">
                <span className="ohb-dial-label">{name}</span>
                <div className="ohb-dial-track">
                  <span className="ohb-dial-dot" style={{ left: pos }} />
                </div>
                <div className="ohb-dial-ends">
                  <span>{lo}</span>
                  <span>{hi}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="ohb-scale-strip">
            Very formal · Formal · Neutral · Informal · Very informal
          </div>
        </div>
      )

    case 5:
      return (
        <div className="ohb-pattern-box">
          <div className="ohb-infer-top">
            <div className="ohb-infer-pill is-mint ohb-infer-speech">“It’s freezing in here.”</div>
            <span className="ohb-flow-arrow" aria-hidden="true">→</span>
            <div className="ohb-infer-pill is-sand">
              <strong>Context: open window</strong>
              <small>and someone who can close it</small>
            </div>
          </div>
          <div className="ohb-infer-down" aria-hidden="true">↓</div>
          <div className="ohb-infer-result">Likely intent: please close the window.</div>
        </div>
      )

    case 6:
      return (
        <div className="ohb-pattern-box">
          <div className="ohb-tokens-5">
            {[
              ['So,', 'start', 'is-mint'],
              ['um,', 'plan', 'is-mint'],
              ['the Thai spot on…', 'hold', 'is-mint'],
              ['no, wait,', 'repair', 'is-sand'],
              ['Oak Street.', 'final detail', 'is-mint'],
            ].map(([text, role, cls]) => (
              <div key={role} className="ohb-token-col">
                <span className={`ohb-token-chip ${cls}`}>{text}</span>
                <small>{role}</small>
              </div>
            ))}
          </div>
          <p className="ohb-pattern-center">
            <strong>Listener: “Mm-hmm.” → keep going</strong>
          </p>
        </div>
      )

    case 7:
      return (
        <div className="ohb-pattern-box">
          <div className="ohb-contrast-2">
            <div className="ohb-contrast-col">
              <div className="ohb-action-bubble is-mint">“Nice job.”</div>
              <span className="ohb-contrast-ctx">Successful task</span>
              <strong className="is-mint-ink">SINCERE PRAISE</strong>
            </div>
            <div className="ohb-contrast-col">
              <div className="ohb-action-bubble is-sand">“Nice job.”</div>
              <span className="ohb-contrast-ctx">Spilled coffee</span>
              <strong className="is-blush-ink">POSSIBLE SARCASM</strong>
            </div>
          </div>
        </div>
      )

    case 8:
      return (
        <div className="ohb-pattern-box">
          <div className="ohb-risk-4">
            <div className="ohb-risk-cell is-mint"><strong>MILD</strong><span>damn</span></div>
            <div className="ohb-risk-cell is-sand"><strong>MODERATE</strong><span>shit</span></div>
            <div className="ohb-risk-cell is-peach"><strong>STRONG</strong><span>fuck</span></div>
            <div className="ohb-risk-cell is-blush"><strong>HIGH RISK</strong><span>slurs / attacks</span></div>
          </div>
          <div className="ohb-risk-arrow">
            <span className="ohb-risk-line" />
            <small>increasing typical social risk →</small>
          </div>
        </div>
      )

    case 9:
      return (
        <div className="ohb-pattern-box">
          <div className="ohb-story-3">
            <div className="ohb-story-pill is-mint">
              <strong>HAIL MARY</strong>
              <small>the expression</small>
            </div>
            <span className="ohb-flow-arrow" aria-hidden="true">→</span>
            <div className="ohb-story-pill is-sand">
              <strong>Long football pass</strong>
              <small>last desperate chance</small>
            </div>
            <span className="ohb-flow-arrow" aria-hidden="true">→</span>
            <div className="ohb-story-pill is-mint">
              <strong>Job application</strong>
              <small>at the last minute</small>
            </div>
          </div>
          <p className="ohb-pattern-center">
            <strong>Sports story → everyday metaphor</strong>
          </p>
        </div>
      )

    case 10:
      return (
        <div className="ohb-pattern-box">
          <div className="ohb-us-schematic">
            <div className="ohb-region-pill is-west"><strong>WEST</strong><span>hella / soda</span></div>
            <div className="ohb-region-pill is-midwest"><strong>MIDWEST</strong><span>ope / pop</span></div>
            <div className="ohb-region-pill is-northeast"><strong>NORTHEAST</strong><span>wicked / soda</span></div>
            <div className="ohb-region-pill is-south"><strong>SOUTH</strong><span>y’all / Coke</span></div>
            <div className="ohb-region-pill is-midatlantic"><strong>MID-ATLANTIC</strong><span>jawn / hoagie</span></div>
          </div>
          <p className="ohb-pattern-subnote">
            <strong>General American: nationwide media convention</strong>
          </p>
        </div>
      )

    case 11:
      return (
        <div className="ohb-pattern-box">
          <div className="ohb-domains-5">
            {[
              ['OFFICE', 'ping me', 'message me', 'is-mint'],
              ['CLINIC', 'PCP', 'regular doctor', 'is-sand'],
              ['KITCHEN', '86’d', 'sold out', 'is-mint'],
              ['GAMING', 'nerf', 'weaken', 'is-sand'],
              ['CAMPUS', 'rubric', 'grading guide', 'is-mint'],
            ].map(([domain, term, gloss, cls]) => (
              <div key={domain} className={`ohb-domain-mini ${cls}`}>
                <span>{domain}</span>
                <strong>{term}</strong>
                <small>{gloss}</small>
              </div>
            ))}
          </div>
        </div>
      )

    case 12:
      return (
        <div className="ohb-pattern-box">
          <div className="ohb-shifts-3">
            {[
              ['nice', 'foolish', 'kind'],
              ['awful', 'full of awe', 'terrible'],
              ['ghost', 'a spirit', 'stop contact'],
            ].map(([word, oldSense, newSense]) => (
              <div key={word} className="ohb-shift-row">
                <strong>{word}</strong>
                <span className="ohb-shift-old">{oldSense}</span>
                <span className="ohb-flow-arrow" aria-hidden="true">→</span>
                <span className="ohb-shift-new">{newSense}</span>
              </div>
            ))}
          </div>
        </div>
      )

    case 13:
    default: {
      const pitchItems = [
        {
          phrase: 'Sure.',
          speakText: 'Sure! Happy to help.',
          label: 'warm agreement',
          tone: 'is-mint',
          path: 'M8 22 Q 52 4 102 22',
          stroke: '#1F5C44',
        },
        {
          phrase: 'Sure…',
          speakText: 'Sure... I guess.',
          label: 'reluctance',
          tone: 'is-sand',
          path: 'M8 21 Q 55 24 102 22',
          stroke: '#B85437',
        },
        {
          phrase: 'Really?',
          speakText: 'Really?',
          label: 'surprise',
          tone: 'is-mint',
          path: 'M8 25 Q 64 24 102 6',
          stroke: '#1F5C44',
        },
        {
          phrase: 'Really.',
          speakText: 'Really.',
          label: 'disbelief',
          tone: 'is-sand',
          path: 'M8 10 Q 52 19 102 27',
          stroke: '#B85437',
        },
      ]
      return (
        <div className="ohb-pattern-box">
          <div className="ohb-pitch-2x2">
            {pitchItems.map((item) => {
              const Tag = onSpeak ? 'button' : 'div'
              return (
                <Tag
                  key={item.phrase}
                  type={onSpeak ? 'button' : undefined}
                  className={`ohb-pitch-tile ${item.tone}${onSpeak ? ' is-playable' : ''}`}
                  onClick={onSpeak ? () => onSpeak(item.speakText) : undefined}
                  aria-label={onSpeak ? `Listen to "${item.phrase}" (${item.label})` : undefined}
                >
                  <div>
                    <strong>{item.phrase}</strong>
                    <span>{item.label}</span>
                  </div>
                  <svg viewBox="0 0 110 34" width="110" height="34" aria-hidden="true">
                    <path d={item.path} fill="none" stroke={item.stroke} strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </Tag>
              )
            })}
          </div>
        </div>
      )
    }
  }
}
