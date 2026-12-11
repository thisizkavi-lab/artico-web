import React, { useId } from 'react';
import type { AvatarKey, SpotSceneKey } from '../../types/course';
import { resolveAvatarKey } from '../PersonAvatar';

export type CharacterPose = 'idle' | 'speaking' | 'thinking';
export type BackdropTheme =
  | 'elevator-lobby'
  | 'cafe-interior'
  | 'bakery-street-day'
  | 'evening-bistro-street'
  | 'office-meeting'
  | 'home-cozy'
  | 'park-outdoors'
  | 'clinic-store';

const INK = '#263445';

interface FullBodyStyle {
  feminineCut: boolean;
  glasses: boolean;
  skin: string;
  skinShadow: string;
  blush: string;
  hair: string;
  hairShade: string;
  hairStyle: 'bob-wave' | 'bob-tucked' | 'long-soft' | 'short-layered' | 'short-parted' | 'curly';
  jacket: string;
  jacketShade: string;
  jacketKind: 'cardigan' | 'blazer' | 'overshirt';
  innerTop: string;
  innerCollar: 'crew' | 'turtleneck';
  pants: string;
  pantsShade: string;
  croppedAnkle: boolean;
  shoes: string;
  shoeStyle: 'flats' | 'loafers';
}

const CHARACTER_STYLES: Record<AvatarKey, FullBodyStyle> = {
  sara: {
    feminineCut: true,
    glasses: false,
    skin: '#f9ddc4',
    skinShadow: '#e4be9c',
    blush: '#eb9488',
    hair: '#6f4024',
    hairShade: '#532e18',
    hairStyle: 'bob-wave',
    jacket: '#6c8f78',
    jacketShade: '#557560',
    jacketKind: 'cardigan',
    innerTop: '#fbf8f2',
    innerCollar: 'crew',
    pants: '#627d98',
    pantsShade: '#4e6780',
    croppedAnkle: true,
    shoes: '#c97d6b',
    shoeStyle: 'flats',
  },
  emma: {
    feminineCut: true,
    glasses: false,
    skin: '#fbe0ca',
    skinShadow: '#e5bfa2',
    blush: '#ed9589',
    hair: '#8c5132',
    hairShade: '#6d3d23',
    hairStyle: 'long-soft',
    jacket: '#d97f67',
    jacketShade: '#bf6851',
    jacketKind: 'cardigan',
    innerTop: '#fcf8f0',
    innerCollar: 'crew',
    pants: '#465c78',
    pantsShade: '#354861',
    croppedAnkle: true,
    shoes: '#8f5d46',
    shoeStyle: 'flats',
  },
  maya: {
    feminineCut: true,
    glasses: true,
    skin: '#d89d76',
    skinShadow: '#bc8059',
    blush: '#cb7062',
    hair: '#2c2220',
    hairShade: '#1b1413',
    hairStyle: 'bob-tucked',
    jacket: '#856c91',
    jacketShade: '#6b5377',
    jacketKind: 'blazer',
    innerTop: '#fbf6f9',
    innerCollar: 'turtleneck',
    pants: '#393343',
    pantsShade: '#282330',
    croppedAnkle: true,
    shoes: '#2b2830',
    shoeStyle: 'flats',
  },
  ben: {
    feminineCut: false,
    glasses: true,
    skin: '#eec29e',
    skinShadow: '#d6a47c',
    blush: '#df8576',
    hair: '#4d382a',
    hairShade: '#37271c',
    hairStyle: 'short-parted',
    jacket: '#c9ae7e',
    jacketShade: '#b09464',
    jacketKind: 'blazer',
    innerTop: '#f9f7f2',
    innerCollar: 'crew',
    pants: '#39485a',
    pantsShade: '#2a3645',
    croppedAnkle: false,
    shoes: '#684c3d',
    shoeStyle: 'loafers',
  },
  alex: {
    feminineCut: false,
    glasses: false,
    skin: '#f2c9a6',
    skinShadow: '#d9ab84',
    blush: '#e28879',
    hair: '#262120',
    hairShade: '#161313',
    hairStyle: 'short-layered',
    jacket: '#5b82a6',
    jacketShade: '#466b8d',
    jacketKind: 'overshirt',
    innerTop: '#faf7f0',
    innerCollar: 'crew',
    pants: '#333b46',
    pantsShade: '#242a33',
    croppedAnkle: false,
    shoes: '#6b5040',
    shoeStyle: 'loafers',
  },
  leo: {
    feminineCut: false,
    glasses: false,
    skin: '#dfb089',
    skinShadow: '#c5926b',
    blush: '#d27868',
    hair: '#242d3a',
    hairShade: '#161d26',
    hairStyle: 'short-layered',
    jacket: '#648570',
    jacketShade: '#4f6d5a',
    jacketKind: 'overshirt',
    innerTop: '#faf6ee',
    innerCollar: 'crew',
    pants: '#354252',
    pantsShade: '#26303d',
    croppedAnkle: false,
    shoes: '#58463b',
    shoeStyle: 'loafers',
  },
  sam: {
    feminineCut: false,
    glasses: false,
    skin: '#b77b55',
    skinShadow: '#99603d',
    blush: '#a95547',
    hair: '#231d1c',
    hairShade: '#141010',
    hairStyle: 'curly',
    jacket: '#cf964c',
    jacketShade: '#b57d36',
    jacketKind: 'cardigan',
    innerTop: '#fbf6ec',
    innerCollar: 'crew',
    pants: '#383f48',
    pantsShade: '#282d34',
    croppedAnkle: false,
    shoes: '#573f31',
    shoeStyle: 'loafers',
  },
  dan: {
    feminineCut: false,
    glasses: false,
    skin: '#9c6547',
    skinShadow: '#7e4d33',
    blush: '#92483e',
    hair: '#201b1a',
    hairShade: '#120f0e',
    hairStyle: 'short-parted',
    jacket: '#8b7b69',
    jacketShade: '#716251',
    jacketKind: 'overshirt',
    innerTop: '#f4f6f9',
    innerCollar: 'crew',
    pants: '#2f3640',
    pantsShade: '#21262e',
    croppedAnkle: false,
    shoes: '#4b392f',
    shoeStyle: 'loafers',
  },
};

export function resolveBackdropTheme(
  scene?: SpotSceneKey,
  titleText?: string,
  settingText?: string
): BackdropTheme {
  const titleLow = (titleText ?? '').toLowerCase();
  const settingLow = (settingText ?? '').toLowerCase();
  const combined = `${scene ?? ''} ${titleLow} ${settingLow}`;

  // 1. Elevator / Lobby / Hotel Front Desk
  if (
    combined.includes('elevator') ||
    combined.includes('lobby') ||
    combined.includes('front desk') ||
    combined.includes('hotel ') ||
    combined.includes('check-in desk')
  ) {
    return 'elevator-lobby';
  }

  // 2. Explicit physical Cafe / Coffee Shop / Espresso Counter setting
  // (Prioritized over conversational topics like "dinner tonight" or "roommates")
  const isExplicitSidewalk =
    settingLow.includes('outside ') ||
    settingLow.includes('sidewalk') ||
    settingLow.includes('strolling') ||
    combined.includes('farmers market') ||
    combined.includes('weekend market');

  if (
    !isExplicitSidewalk &&
    /\b(at (?:a |the |their |our )?(?:noisy |corner |sunny |neighborhood |same )?(?:cafe|coffee shop|tea shop|diner)|cafe table|coffee counter|coffee meetup|espresso machine|barista|morning coffee)\b/.test(
      combined
    )
  ) {
    return 'cafe-interior';
  }

  // 3. Explicit Evening Bistro / Dinner Out / Pub / Karaoke venue
  if (
    /\b(bistro|outside the restaurant|sat down for dinner|friday dinner|birthday dinner|at (?:a |the )?(?:pub|bar|karaoke))\b/.test(
      combined
    )
  ) {
    return 'evening-bistro-street';
  }

  // 4. Explicit Physical Office / Desk / Conference / Campus / Video Call setting
  if (
    /\b(at (?:her|his|my|their) desks?|by [a-z']+\s+desk|in the office|outside the office|office kitchen|break room|conference|stand-up|1-on-1|slack|kickoff call|video |zoom|lecture|prof\.|professor|campus|class |presentation|slides|ta )\b/.test(
      combined
    )
  ) {
    return 'office-meeting';
  }

  // 5. Park / Run Club / Courts / Trail / Lake / Outdoors
  if (
    combined.includes('park') ||
    combined.includes('run club') ||
    combined.includes('group run') ||
    combined.includes('jog') ||
    combined.includes('water table') ||
    combined.includes('pickleball') ||
    combined.includes('court') ||
    combined.includes('rec center') ||
    combined.includes('gym') ||
    combined.includes('lake') ||
    combined.includes('outdoors') ||
    combined.includes('trail') ||
    combined.includes('picnic')
  ) {
    return 'park-outdoors';
  }

  // 6. Indoor Home / Apartment / Couch / Home Kitchen
  if (
    combined.includes('at home') ||
    combined.includes('living room') ||
    combined.includes('couch') ||
    combined.includes('sofa') ||
    combined.includes('shared apartment') ||
    combined.includes("'s apartment") ||
    combined.includes('apartment kitchen') ||
    combined.includes('apartment door') ||
    combined.includes('moving boxes') ||
    combined.includes('sublet') ||
    combined.includes('housewarming') ||
    combined.includes('potluck')
  ) {
    return 'home-cozy';
  }

  // 7. Transit / Airport / Clinic / Pharmacy / Retail Store / Salon / Theater
  if (
    combined.includes('clinic') ||
    combined.includes('doctor') ||
    combined.includes('dentist') ||
    combined.includes('pharmacy') ||
    combined.includes('grocery') ||
    combined.includes('aisle') ||
    combined.includes('checkout') ||
    combined.includes('store') ||
    (!combined.includes('coffee shop') &&
      !combined.includes('tea shop') &&
      combined.includes('shop')) ||
    combined.includes('salon') ||
    combined.includes('hair studio') ||
    combined.includes('barbershop') ||
    combined.includes('bank') ||
    combined.includes('dmv') ||
    combined.includes('ups') ||
    combined.includes('return ') ||
    combined.includes('airport') ||
    combined.includes('flight') ||
    combined.includes('boarding') ||
    combined.includes('gate ') ||
    combined.includes('baggage') ||
    combined.includes('customs') ||
    combined.includes('border control') ||
    combined.includes('rental ') ||
    combined.includes('station') ||
    combined.includes('subway') ||
    combined.includes('train') ||
    combined.includes('transfer stop') ||
    combined.includes('theater') ||
    combined.includes('matinee')
  ) {
    return 'clinic-store';
  }

  // 8. Broader Work / Office / Interview / Client contexts
  if (
    combined.includes('office') ||
    combined.includes('manager') ||
    combined.includes('desk') ||
    combined.includes('colleague') ||
    combined.includes('coworker') ||
    combined.includes('client') ||
    combined.includes('recruiter') ||
    combined.includes('interview') ||
    combined.includes('handoff') ||
    combined.includes('project') ||
    combined.includes('audit') ||
    combined.includes('summit') ||
    combined.includes('w-9')
  ) {
    return 'office-meeting';
  }

  // 9. Broader Home / Kitchen / Roommate / Patio contexts
  if (
    combined.includes('kitchen') ||
    combined.includes('apartment') ||
    combined.includes('roommate') ||
    combined.includes('patio')
  ) {
    return 'home-cozy';
  }

  // 10. Evening Out / Dinner / Happy Hour / Night
  if (
    combined.includes('dinner') ||
    combined.includes('pub') ||
    combined.includes('happy hour') ||
    combined.includes('bar ') ||
    combined.includes('karaoke') ||
    combined.includes('evening') ||
    combined.includes('night') ||
    combined.includes('tonight')
  ) {
    return 'evening-bistro-street';
  }

  // 11. Daytime Sidewalk / Market / Street Stroll
  if (
    isExplicitSidewalk ||
    settingLow.includes('stroll ') ||
    titleLow.includes('sidewalk') ||
    titleLow.includes('walk a ')
  ) {
    return 'bakery-street-day';
  }

  // 12. Cafe / Coffee / Bakery / Lunch / Restaurant
  if (
    combined.includes('cafe') ||
    combined.includes('coffee') ||
    combined.includes('drive-thru') ||
    combined.includes('bakery') ||
    combined.includes('tea') ||
    combined.includes('lunch') ||
    combined.includes('brunch') ||
    combined.includes('restaurant') ||
    combined.includes('shack') ||
    combined.includes('diner')
  ) {
    return 'cafe-interior';
  }

  if (combined.includes('street') || combined.includes('walk ') || combined.includes('block')) {
    return 'bakery-street-day';
  }

  return 'cafe-interior';
}

const PottedFoliage: React.FC<{ x: number; y: number; scale?: number; potColor?: string }> = ({
  x,
  y,
  scale = 1,
  potColor = '#c87c56',
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="40" rx="22" ry="4.5" fill="rgba(30, 41, 59, 0.12)" />
    <path
      d="M -4 6 C -24 -8, -28 -30, -13 -39 C -2 -33, 2 -14, -2 6 Z"
      fill="#5e9469"
      stroke={INK}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M 4 6 C 24 -8, 30 -32, 14 -41 C 3 -33, -1 -14, 3 6 Z"
      fill="#75ab7f"
      stroke={INK}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M 0 8 C -9 -14, -7 -44, 1 -53 C 10 -44, 10 -14, 1 8 Z"
      fill="#4e835a"
      stroke={INK}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M -17 6 H 17 L 13 38 H -13 Z"
      fill={potColor}
      stroke={INK}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <rect
      x="-19"
      y="2"
      width="38"
      height="6"
      rx="2.5"
      fill={potColor}
      stroke={INK}
      strokeWidth="1.6"
    />
  </g>
);

export interface StageBackdropSvgProps {
  theme: BackdropTheme;
}

/**
 * Rich, warm, full-color atmospheric scene worlds with sunlight, lighting depth,
 * architectural character, and setting-authentic props.
 */
export const StageBackdropSvg: React.FC<StageBackdropSvgProps> = ({ theme }) => {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  return (
    <svg
      className="pia-backdrop-svg"
      viewBox="0 0 960 410"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* 1. SUNLIT MORNING APARTMENT ELEVATOR LOBBY */}
      {theme === 'elevator-lobby' && (
        <g>
          <defs>
            <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff8eb" />
              <stop offset="55%" stopColor="#f6efe2" />
              <stop offset="100%" stopColor="#ede3d2" />
            </linearGradient>
            <linearGradient id={`${uid}-floor`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e4d4bc" />
              <stop offset="100%" stopColor="#d3bfa2" />
            </linearGradient>
            <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dff0fc" />
              <stop offset="65%" stopColor="#fef2d6" />
              <stop offset="100%" stopColor="#fde1ae" />
            </linearGradient>
            <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff4cc" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#fff4cc" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`${uid}-steel`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#cfd7e0" />
              <stop offset="48%" stopColor="#e4eaf0" />
              <stop offset="100%" stopColor="#c5ced8" />
            </linearGradient>
            <radialGradient id={`${uid}-sconce`} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#ffe79e" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ffe79e" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Warm architectural lobby wall & wainscot */}
          <rect x="0" y="0" width="960" height="346" fill={`url(#${uid}-wall)`} />
          <rect x="0" y="256" width="960" height="90" fill="#efe4d2" />
          <line x1="0" y1="256" x2="960" y2="256" stroke="#d8cab4" strokeWidth="2" />

          {/* Tall sunlit morning lobby window on left */}
          <g>
            <rect x="26" y="28" width="186" height="266" rx="4" fill={`url(#${uid}-sky)`} stroke="#8c7a65" strokeWidth="3" />
            <circle cx="96" cy="84" r="24" fill="#ffe082" opacity="0.78" />
            {/* Courtyard greenery outside */}
            <circle cx="74" cy="236" r="46" fill="#92c28c" opacity="0.88" />
            <circle cx="152" cy="246" r="52" fill="#7cb077" opacity="0.88" />
            <rect x="26" y="268" width="186" height="26" fill="#d9cab3" opacity="0.55" />
            {/* Window mullions */}
            <line x1="119" y1="28" x2="119" y2="294" stroke="#8c7a65" strokeWidth="2.5" />
            <line x1="26" y1="126" x2="212" y2="126" stroke="#8c7a65" strokeWidth="2.5" />
            <line x1="26" y1="216" x2="212" y2="216" stroke="#8c7a65" strokeWidth="2.5" />
          </g>

          {/* Warm brass wall sconces */}
          {[288, 672].map((sx) => (
            <g key={sx}>
              <circle cx={sx} cy="118" r="46" fill={`url(#${uid}-sconce)`} />
              <rect x={sx - 7} y="106" width="14" height="26" rx="4" fill="#fff3c4" stroke="#8b6f3d" strokeWidth="1.6" />
              <rect x={sx - 10} y="122" width="20" height="5" rx="2" fill="#b08b4f" />
            </g>
          ))}

          {/* Central recessed elevator casing & brushed doors */}
          <rect x="336" y="34" width="288" height="312" rx="3" fill="#d8cfc0" stroke="#9e907d" strokeWidth="2" />
          <rect x="354" y="68" width="125" height="278" fill={`url(#${uid}-steel)`} stroke="#7c8794" strokeWidth="1.8" />
          <rect x="481" y="68" width="125" height="278" fill={`url(#${uid}-steel)`} stroke="#7c8794" strokeWidth="1.8" />
          <line x1="480" y1="68" x2="480" y2="346" stroke="#5c6672" strokeWidth="2.4" />

          {/* Glowing warm floor indicator panel */}
          <rect x="434" y="43" width="92" height="17" rx="5" fill="#353f4d" />
          <polygon points="458,47 463,55 453,55" fill="#ffcf6e" />
          <circle cx="482" cy="51.5" r="3" fill="#ffcf6e" />
          <circle cx="498" cy="51.5" r="3" fill="#6f7c8c" />

          {/* Elevator call button plate */}
          <rect x="638" y="186" width="18" height="38" rx="4" fill="#d8c39e" stroke="#8f7854" strokeWidth="1.5" />
          <circle cx="647" cy="198" r="3.5" fill="#fff6d6" stroke="#8f7854" strokeWidth="1.2" />
          <circle cx="647" cy="212" r="3.5" fill="#efe8dc" stroke="#8f7854" strokeWidth="1.2" />

          {/* Right architectural framed lobby art & walnut bench */}
          <rect x="734" y="68" width="156" height="114" rx="4" fill="#fbf7ef" stroke="#b9a78f" strokeWidth="2" />
          <circle cx="792" cy="118" r="24" fill="#e9c38e" opacity="0.65" />
          <path d="M 748 166 Q 795 132 838 156 T 876 146 V 170 H 748 Z" fill="#8fb097" opacity="0.7" />

          {/* Honey terrazzo floor & morning sunbeam */}
          <rect x="0" y="346" width="960" height="64" fill={`url(#${uid}-floor)`} />
          <line x1="0" y1="346" x2="960" y2="346" stroke="#b59f82" strokeWidth="2" />

          {/* Lobby plant & walnut bench */}
          <PottedFoliage x={268} y={306} scale={0.95} />
          <g transform="translate(796, 304)">
            <ellipse cx="0" cy="44" rx="76" ry="5" fill="rgba(30, 41, 59, 0.1)" />
            <rect x="-72" y="0" width="144" height="12" rx="4" fill="#b68558" stroke={INK} strokeWidth="1.6" />
            <rect x="-64" y="-8" width="46" height="9" rx="4" fill="#d89d76" stroke={INK} strokeWidth="1.4" />
            <line x1="-56" y1="12" x2="-60" y2="42" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="56" y1="12" x2="60" y2="42" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          </g>

          {/* Diagonal golden morning sunbeam from left window */}
          <polygon points="26,28 212,28 520,410 110,410" fill={`url(#${uid}-beam)`} />
        </g>
      )}

      {/* 2. COZY SUNLIT NEIGHBORHOOD CAFE */}
      {theme === 'cafe-interior' && (
        <g>
          <defs>
            <linearGradient id={`${uid}-cwall`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fdf5e6" />
              <stop offset="100%" stopColor="#f3e3c8" />
            </linearGradient>
            <linearGradient id={`${uid}-cfloor`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dec09c" />
              <stop offset="100%" stopColor="#cca880" />
            </linearGradient>
            <linearGradient id={`${uid}-cbeam`} x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff5cf" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#fff5cf" stopOpacity="0" />
            </linearGradient>
            <radialGradient id={`${uid}-pendant`} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#ffe599" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#ffe599" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width="960" height="346" fill={`url(#${uid}-cwall)`} />
          {/* Subtle warm plaster wainscot */}
          <rect x="0" y="246" width="960" height="100" fill="#ebd8ba" opacity="0.55" />

          {/* Sunlit cafe street window on right with awning */}
          <g>
            <rect x="664" y="32" width="260" height="226" rx="5" fill="#dff0fc" stroke="#8a6b52" strokeWidth="2.4" />
            <circle cx="854" cy="86" r="22" fill="#ffe282" opacity="0.84" />
            <circle cx="728" cy="214" r="46" fill="#92c28c" opacity="0.9" />
            <circle cx="826" cy="208" r="54" fill="#7cb076" opacity="0.9" />
            <path d="M 664 32 H 924 L 916 66 H 672 Z" fill="#58826b" />
            {[694, 742, 790, 838, 886].map((ax) => (
              <rect key={ax} x={ax} y="32" width="22" height="34" fill="#faf4e8" opacity="0.92" />
            ))}
            <line x1="794" y1="66" x2="794" y2="258" stroke="#8a6b52" strokeWidth="2.2" />
            <line x1="664" y1="166" x2="924" y2="166" stroke="#8a6b52" strokeWidth="2.2" />
          </g>

          {/* Back wall menu board & warm oak coffee shelf (soft background ink for depth) */}
          <rect x="62" y="38" width="164" height="76" rx="4" fill="#3a4a43" stroke="#7a5e47" strokeWidth="2" />
          <line x1="86" y1="62" x2="194" y2="62" stroke="#ebe0cb" strokeWidth="2.8" strokeLinecap="round" opacity="0.72" />
          <line x1="86" y1="80" x2="172" y2="80" stroke="#ebe0cb" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
          <line x1="86" y1="95" x2="184" y2="95" stroke="#ebe0cb" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />

          <rect x="266" y="96" width="332" height="7" rx="3" fill="#a47751" stroke="#6f4e34" strokeWidth="1.3" />
          <rect x="292" y="65" width="25" height="31" rx="3" fill="#dc896e" stroke="#6f4e34" strokeWidth="1.3" />
          <rect x="328" y="71" width="23" height="25" rx="3" fill="#739681" stroke="#6f4e34" strokeWidth="1.3" />
          <rect x="364" y="61" width="27" height="35" rx="3" fill="#e5ba6e" stroke="#6f4e34" strokeWidth="1.3" />
          <path d="M 442 96 L 450 73 H 468 L 476 96 Z" fill="#fbf7f0" stroke="#6f4e34" strokeWidth="1.3" />
          <circle cx="536" cy="82" r="13" fill="#7eb087" stroke="#53785a" strokeWidth="1.2" />
          <rect x="526" y="84" width="20" height="12" rx="2" fill="#cb805b" stroke="#6f4e34" strokeWidth="1.2" />

          {/* Warm brass pendant lights */}
          {[290, 446, 594].map((lx) => (
            <g key={lx}>
              <circle cx={lx} cy="96" r="58" fill={`url(#${uid}-pendant)`} />
              <line x1={lx} y1="0" x2={lx} y2="62" stroke="#6a5647" strokeWidth="1.8" />
              <path
                d={`M ${lx - 23} 78 Q ${lx} 51 ${lx + 23} 78 Z`}
                fill="#dba04e"
                stroke="#6a4e2d"
                strokeWidth="1.4"
              />
              <circle cx={lx} cy="80" r="5" fill="#fff7d1" />
            </g>
          ))}

          {/* Espresso machine & glass pastry dome on counter */}
          <rect x="218" y="158" width="106" height="64" rx="5" fill="#678d80" stroke="#466359" strokeWidth="1.5" />
          <rect x="232" y="170" width="78" height="13" rx="3" fill="#e2eaf0" stroke="#5c7485" strokeWidth="1.2" />
          <path
            d="M 256 150 Q 251 138 258 130 M 274 148 Q 280 136 273 127"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.88"
          />

          <path
            d="M 468 222 A 38 31 0 0 1 544 222 Z"
            fill="rgba(255, 255, 255, 0.62)"
            stroke="#7d6b58"
            strokeWidth="1.4"
          />
          <ellipse cx="506" cy="214" rx="17" ry="7.5" fill="#dfa055" stroke="#7d562c" strokeWidth="1.2" />

          {/* Walnut & slatted-oak espresso bar */}
          <rect x="164" y="220" width="468" height="13" rx="3" fill="#85583a" stroke="#5c3b24" strokeWidth="1.5" />
          <rect x="176" y="233" width="444" height="113" fill="#cfa278" stroke="#8a6543" strokeWidth="1.4" />
          {[220, 264, 308, 352, 396, 440, 484, 528, 572].map((vx) => (
            <line key={vx} x1={vx} y1="234" x2={vx} y2="345" stroke="#b68960" strokeWidth="1.8" />
          ))}

          {/* Warm oak floor & cafe stools */}
          <rect x="0" y="346" width="960" height="64" fill={`url(#${uid}-cfloor)`} />
          <line x1="0" y1="346" x2="960" y2="346" stroke="#a67e58" strokeWidth="1.8" />

          {[312, 488].map((sx) => (
            <g key={sx}>
              <ellipse cx={sx} cy="352" rx="28" ry="4.5" fill="rgba(30, 41, 59, 0.1)" />
              <line x1={sx - 14} y1="280" x2={sx - 20} y2="350" stroke="#594638" strokeWidth="2.6" strokeLinecap="round" />
              <line x1={sx + 14} y1="280" x2={sx + 20} y2="350" stroke="#594638" strokeWidth="2.6" strokeLinecap="round" />
              <line x1={sx - 17} y1="318" x2={sx + 17} y2="318" stroke="#594638" strokeWidth="2" />
              <rect x={sx - 25} y="268" width="50" height="12" rx="6" fill="#916142" stroke="#593b26" strokeWidth="1.4" />
            </g>
          ))}

          <PottedFoliage x={642} y={308} scale={0.88} />

          {/* Diagonal cafe window sunbeam */}
          <polygon points="664,66 924,66 760,410 470,410" fill={`url(#${uid}-cbeam)`} />
        </g>
      )}

      {/* 3. SUNNY NEIGHBORHOOD BAKERY / SIDEWALK */}
      {theme === 'bakery-street-day' && (
        <g>
          <defs>
            <linearGradient id={`${uid}-ssky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d5ecfc" />
              <stop offset="68%" stopColor="#f5f6ed" />
              <stop offset="100%" stopColor="#fcefda" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="960" height="334" fill={`url(#${uid}-ssky)`} />
          <circle cx="776" cy="68" r="28" fill="#ffe078" opacity="0.88" />

          {/* Warm sandstone bakery building on left-center */}
          <rect x="34" y="24" width="504" height="310" fill="#f5e6d0" stroke={INK} strokeWidth="1.8" />
          {/* Striped terracotta & cream awning */}
          <path d="M 22 108 L 44 68 H 532 L 552 108 Z" fill="#cf6e55" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          {[76, 148, 220, 292, 364, 436, 504].map((ax) => (
            <polygon
              key={ax}
              points={`${ax},68 ${ax + 34},68 ${ax + 40},108 ${ax + 4},108`}
              fill="#fbf6ec"
            />
          ))}

          {/* Warm glowing bakery display window & flower box */}
          <rect x="86" y="132" width="248" height="136" rx="4" fill="#ffefc7" stroke={INK} strokeWidth="2" />
          <line x1="210" y1="132" x2="210" y2="268" stroke={INK} strokeWidth="2" />
          <rect x="78" y="264" width="264" height="18" rx="4" fill="#b97752" stroke={INK} strokeWidth="1.6" />
          {[104, 142, 180, 218, 256, 294, 322].map((fx) => (
            <circle key={fx} cx={fx} cy="260" r="10" fill="#73a879" stroke={INK} strokeWidth="1.3" />
          ))}
          <rect x="382" y="132" width="108" height="202" rx="3" fill="#6f8d79" stroke={INK} strokeWidth="1.8" />
          <rect x="398" y="150" width="76" height="96" rx="2" fill="#ffefc7" stroke={INK} strokeWidth="1.5" />

          {/* Sunlit neighborhood trees & wrought-iron streetlamp on right */}
          <path d="M 538 272 Q 720 246 960 264 V 334 H 538 Z" fill="#b8d9b2" />
          {[636, 846].map((tx, idx) => (
            <g key={tx} transform={`translate(${tx}, ${idx === 0 ? 196 : 186})`}>
              <rect x="-7" y="20" width="14" height="118" fill="#8b6548" stroke={INK} strokeWidth="1.6" />
              <circle cx="-26" cy="4" r="36" fill="#6da369" stroke={INK} strokeWidth="1.6" />
              <circle cx="28" cy="6" r="34" fill="#6da369" stroke={INK} strokeWidth="1.6" />
              <circle cx="0" cy="-22" r="44" fill="#86ba81" stroke={INK} strokeWidth="1.6" />
            </g>
          ))}

          {/* Warm sunlit sidewalk */}
          <rect x="0" y="334" width="960" height="76" fill="#eadbc4" stroke={INK} strokeWidth="1.8" />
          <line x1="0" y1="344" x2="960" y2="344" stroke="#d5c2a6" strokeWidth="2" />
        </g>
      )}

      {/* 4. TWILIGHT / EVENING BISTRO TERRACE & STREET */}
      {theme === 'evening-bistro-street' && (
        <g>
          <defs>
            <linearGradient id={`${uid}-nsky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e2d4d" />
              <stop offset="62%" stopColor="#394c73" />
              <stop offset="100%" stopColor="#615d82" />
            </linearGradient>
            <radialGradient id={`${uid}-bulb`} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#ffe89c" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#ffe89c" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width="960" height="338" fill={`url(#${uid}-nsky)`} />

          {/* Crescent moon & subtle stars */}
          <path
            d="M 818 54 A 20 20 0 1 1 798 82 A 15.5 15.5 0 1 0 818 54 Z"
            fill="#ffe591"
          />
          {[
            [620, 48],
            [694, 72],
            [748, 38],
            [884, 66],
            [912, 42],
          ].map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r="2" fill="#fff2c2" opacity="0.85" />
          ))}

          {/* Warm glowing neighborhood bistro facade */}
          <rect x="48" y="54" width="496" height="284" fill="#37445c" stroke={INK} strokeWidth="1.8" />
          <path d="M 38 124 L 58 88 H 534 L 554 124 Z" fill="#8b463d" stroke={INK} strokeWidth="1.8" />
          <rect x="96" y="146" width="236" height="132" rx="4" fill="#ffe291" stroke={INK} strokeWidth="2" />
          <line x1="214" y1="146" x2="214" y2="278" stroke="#5b4330" strokeWidth="2.5" />
          <rect x="378" y="146" width="112" height="192" rx="3" fill="#4f3b34" stroke={INK} strokeWidth="1.8" />
          <rect x="396" y="164" width="76" height="96" rx="2" fill="#ffe59e" stroke={INK} strokeWidth="1.5" />

          {/* Overhead golden festoon string lights */}
          <path
            d="M 40 34 Q 270 78 490 42 Q 720 78 930 30"
            fill="none"
            stroke="#1b2434"
            strokeWidth="1.8"
          />
          {[140, 250, 360, 490, 610, 730, 845].map((bx) => {
            const by = bx === 490 ? 44 : 56;
            return (
              <g key={bx}>
                <circle cx={bx} cy={by} r="24" fill={`url(#${uid}-bulb)`} />
                <circle cx={bx} cy={by} r="5.5" fill="#fff0ad" stroke={INK} strokeWidth="1.3" />
              </g>
            );
          })}

          {/* Vintage streetlamp casting warm golden light cone */}
          <polygon points="698,108 722,108 796,342 624,342" fill="#ffe494" opacity="0.18" />
          <line x1="710" y1="106" x2="710" y2="338" stroke="#1e2736" strokeWidth="5" />
          <path d="M 694 106 H 726 L 720 128 H 700 Z" fill="#ffe794" stroke={INK} strokeWidth="1.6" />
          <path d="M 688 106 Q 710 92 732 106 Z" fill="#263347" stroke={INK} strokeWidth="1.6" />

          {/* Twilight flagstone sidewalk */}
          <rect x="0" y="338" width="960" height="72" fill="#525f77" stroke={INK} strokeWidth="1.8" />
          <line x1="0" y1="347" x2="960" y2="347" stroke="#667591" strokeWidth="2" />
        </g>
      )}

      {/* 5. SUNLIT MODERN STUDIO OFFICE / MEETING ROOM */}
      {theme === 'office-meeting' && (
        <g>
          <defs>
            <linearGradient id={`${uid}-owall`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f8f6f0" />
              <stop offset="100%" stopColor="#ede9df" />
            </linearGradient>
            <linearGradient id={`${uid}-ofloor`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dfc9ad" />
              <stop offset="100%" stopColor="#cfb392" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="960" height="346" fill={`url(#${uid}-owall)`} />

          {/* Wide sunlit studio window on right */}
          <rect x="476" y="34" width="436" height="236" rx="4" fill="#dff0fc" stroke="#64748b" strokeWidth="2.5" />
          <circle cx="826" cy="86" r="22" fill="#ffe284" opacity="0.8" />
          {/* Soft city skyline silhouettes */}
          <g fill="#b9d4ea">
            <rect x="512" y="156" width="58" height="114" />
            <rect x="582" y="132" width="66" height="138" />
            <rect x="664" y="168" width="54" height="102" />
            <rect x="742" y="142" width="64" height="128" />
          </g>
          <line x1="622" y1="34" x2="622" y2="270" stroke="#64748b" strokeWidth="2.2" />
          <line x1="768" y1="34" x2="768" y2="270" stroke="#64748b" strokeWidth="2.2" />
          <line x1="476" y1="184" x2="912" y2="184" stroke="#64748b" strokeWidth="2.2" />

          {/* Left oak credenza & studio shelving */}
          <rect x="56" y="54" width="356" height="146" rx="4" fill="#f3efe6" stroke="#cbbba4" strokeWidth="2" />
          <line x1="56" y1="128" x2="412" y2="128" stroke="#c8b398" strokeWidth="4" />
          {/* Binders & books */}
          <rect x="86" y="78" width="16" height="48" rx="2" fill="#5e84a8" stroke={INK} strokeWidth="1.4" />
          <rect x="106" y="78" width="16" height="48" rx="2" fill="#cf795e" stroke={INK} strokeWidth="1.4" />
          <rect x="126" y="84" width="16" height="42" rx="2" fill="#6f967c" stroke={INK} strokeWidth="1.4" />
          <rect x="242" y="72" width="136" height="48" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
          <line x1="258" y1="88" x2="346" y2="88" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
          <line x1="258" y1="104" x2="322" y2="104" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

          {/* Lower oak credenza */}
          <rect x="52" y="236" width="364" height="110" rx="3" fill="#d6b48e" stroke={INK} strokeWidth="1.7" />
          <line x1="174" y1="236" x2="174" y2="346" stroke="#b59069" strokeWidth="2" />
          <line x1="294" y1="236" x2="294" y2="346" stroke="#b59069" strokeWidth="2" />

          <rect x="0" y="346" width="960" height="64" fill={`url(#${uid}-ofloor)`} />
          <line x1="0" y1="346" x2="960" y2="346" stroke="#b3926d" strokeWidth="2" />
          <PottedFoliage x={446} y={308} scale={0.92} />
        </g>
      )}

      {/* 6. COZY SUNLIT APARTMENT LIVING ROOM */}
      {theme === 'home-cozy' && (
        <g>
          <rect x="0" y="0" width="960" height="346" fill="#fbf4e7" />
          <rect x="0" y="346" width="960" height="64" fill="#dec2a0" />
          <ellipse cx="480" cy="376" rx="330" ry="20" fill="#efe4d2" stroke="#d5c3aa" strokeWidth="1.5" />

          {/* Curtained sunlit window */}
          <rect x="566" y="42" width="268" height="206" rx="4" fill="#dff0fc" stroke="#8c6d53" strokeWidth="2.5" />
          <circle cx="754" cy="92" r="22" fill="#ffe285" opacity="0.85" />
          <circle cx="648" cy="212" r="46" fill="#89bc84" />
          <line x1="700" y1="42" x2="700" y2="248" stroke="#8c6d53" strokeWidth="2.2" />
          <path d="M 552 36 H 592 L 580 262 H 546 Z" fill="#e8d3b9" stroke={INK} strokeWidth="1.5" />
          <path d="M 808 36 H 848 L 854 262 H 820 Z" fill="#e8d3b9" stroke={INK} strokeWidth="1.5" />

          {/* Warm wooden bookcase & lamp */}
          <rect x="78" y="68" width="244" height="278" rx="4" fill="#c99b70" stroke={INK} strokeWidth="1.8" />
          <rect x="94" y="86" width="212" height="72" fill="#eedcc4" />
          <rect x="94" y="172" width="212" height="72" fill="#eedcc4" />
          <rect x="112" y="106" width="16" height="52" fill="#cf6e55" stroke={INK} strokeWidth="1.3" />
          <rect x="132" y="114" width="16" height="44" fill="#597da1" stroke={INK} strokeWidth="1.3" />
          <rect x="152" y="108" width="18" height="50" fill="#6b9477" stroke={INK} strokeWidth="1.3" />

          {/* Framed wall art */}
          <rect x="378" y="76" width="128" height="96" rx="4" fill="#ffffff" stroke="#b69878" strokeWidth="2" />
          <circle cx="424" cy="112" r="16" fill="#f2b880" />
          <path d="M 390 158 Q 434 128 494 154 V 162 H 390 Z" fill="#7da688" />

          <line x1="0" y1="346" x2="960" y2="346" stroke="#b6906a" strokeWidth="2" />
          <PottedFoliage x={358} y={308} scale={0.88} />
        </g>
      )}

      {/* 7. SUNLIT NEIGHBORHOOD PARK */}
      {theme === 'park-outdoors' && (
        <g>
          <defs>
            <linearGradient id={`${uid}-psky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d4edfc" />
              <stop offset="100%" stopColor="#f5fbfe" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="960" height="346" fill={`url(#${uid}-psky)`} />
          <circle cx="792" cy="68" r="28" fill="#ffe074" opacity="0.9" />
          <path
            d="M 0 264 Q 240 212 520 248 T 960 228 V 356 H 0 Z"
            fill="#b7ddb3"
            stroke={INK}
            strokeWidth="1.5"
          />
          <path
            d="M 0 304 Q 310 268 620 296 T 960 282 V 410 H 0 Z"
            fill="#92c58e"
            stroke={INK}
            strokeWidth="1.5"
          />
          <rect x="0" y="342" width="960" height="68" fill="#efe0c6" stroke={INK} strokeWidth="1.6" />

          {/* Wooden park bench */}
          <g transform="translate(480, 296)">
            <rect x="-86" y="-22" width="172" height="12" rx="3" fill="#c78b59" stroke={INK} strokeWidth="1.6" />
            <rect x="-86" y="-4" width="172" height="11" rx="3" fill="#c78b59" stroke={INK} strokeWidth="1.6" />
            <rect x="-94" y="12" width="188" height="11" rx="3" fill="#b07545" stroke={INK} strokeWidth="1.6" />
            <line x1="-68" y1="-22" x2="-68" y2="46" stroke={INK} strokeWidth="3.2" />
            <line x1="68" y1="-22" x2="68" y2="46" stroke={INK} strokeWidth="3.2" />
          </g>
        </g>
      )}

      {/* 8. BRIGHT WELCOMING SERVICE / CLINIC / STORE ATRIUM */}
      {theme === 'clinic-store' && (
        <g>
          <rect x="0" y="0" width="960" height="346" fill="#f5f7f9" />
          <rect x="64" y="36" width="832" height="86" rx="4" fill="#dff0fc" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="190" y="226" width="580" height="14" rx="3" fill="#b8926a" stroke={INK} strokeWidth="1.6" />
          <rect x="204" y="240" width="552" height="106" fill="#e9eef4" stroke={INK} strokeWidth="1.6" />
          <rect x="0" y="346" width="960" height="64" fill="#dce2ea" />
          <line x1="0" y1="346" x2="960" y2="346" stroke="#bcc6d4" strokeWidth="2" />
          <PottedFoliage x={164} y={308} scale={0.9} />
          <PottedFoliage x={796} y={308} scale={0.9} />
        </g>
      )}
    </svg>
  );
};

export interface StageCharacterSvgProps {
  avatar?: AvatarKey;
  who?: string;
  speakerIndex?: number;
  side: 'left' | 'right';
  pose: CharacterPose;
  isAudioPlaying?: boolean;
}

/**
 * Warm editorial full-body standing character anchored naturally in the environment.
 */
export const StageCharacterSvg: React.FC<StageCharacterSvgProps> = ({
  avatar,
  who,
  speakerIndex,
  side,
  pose,
  isAudioPlaying = false,
}) => {
  const key = resolveAvatarKey(avatar, who, speakerIndex);
  const st = CHARACTER_STYLES[key];

  const mirrorTransform = side === 'right' ? 'translate(160, 0) scale(-1, 1)' : undefined;

  return (
    <svg
      className={`pia-fullbody-svg is-pose-${pose}${isAudioPlaying ? ' is-talking-anim' : ''}`}
      viewBox="0 0 160 360"
      aria-hidden="true"
    >
      {/* Warm grounded contact shadow */}
      <ellipse cx="80" cy="347" rx="40" ry="7.5" fill="rgba(26, 36, 48, 0.16)" />

      <g transform={mirrorTransform}>
        {/* 1. BACK HAIR */}
        {st.hairStyle === 'bob-wave' && (
          <path
            d="M 46 52 C 40 74, 42 98, 49 109 C 56 114, 104 114, 111 108 C 118 96, 118 72, 112 52 Z"
            fill={st.hair}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}
        {st.hairStyle === 'bob-tucked' && (
          <path
            d="M 48 54 C 44 76, 46 97, 53 106 L 106 106 C 112 96, 113 76, 109 54 Z"
            fill={st.hair}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}
        {st.hairStyle === 'long-soft' && (
          <path
            d="M 45 50 C 38 80, 40 116, 48 132 C 62 138, 98 138, 111 130 C 119 114, 120 80, 113 50 Z"
            fill={st.hair}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}
        {st.hairStyle === 'curly' && (
          <g fill={st.hair} stroke={INK} strokeWidth="1.9">
            <circle cx="50" cy="48" r="13" />
            <circle cx="108" cy="48" r="13" />
            <circle cx="56" cy="30" r="14" />
            <circle cx="102" cy="30" r="14" />
            <circle cx="79" cy="24" r="15" />
          </g>
        )}

        {/* 2. SHOES & ANKLES */}
        {st.croppedAnkle && (
          <g fill={st.skin} stroke={INK} strokeWidth="1.9">
            <rect x="62" y="306" width="11" height="26" rx="3" />
            <rect x="85" y="306" width="11" height="28" rx="3" />
          </g>
        )}

        {st.shoeStyle === 'flats' ? (
          <g stroke={INK} strokeWidth="1.95" strokeLinejoin="round">
            <path
              d="M 60 330 C 56 334, 57 341, 67 341 L 80 339 C 82 336, 77 331, 72 330 Z"
              fill={st.shoes}
            />
            <path
              d="M 83 332 C 80 338, 83 345, 93 345 C 101 345, 104 339, 98 333 Z"
              fill={st.shoes}
            />
          </g>
        ) : (
          <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
            <path
              d="M 54 328 L 76 328 L 78 341 C 68 344, 52 343, 49 338 C 48 334, 51 330, 54 328 Z"
              fill={st.shoes}
            />
            <path
              d="M 84 328 L 106 328 C 112 331, 114 336, 112 340 C 108 344, 92 344, 83 341 Z"
              fill={st.shoes}
            />
          </g>
        )}

        {/* 3. TROUSERS / SLACKS */}
        {st.feminineCut ? (
          <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
            <path
              d={`M 53 204 L 107 204 L 99 ${st.croppedAnkle ? 310 : 327} L 84 ${
                st.croppedAnkle ? 310 : 327
              } L 80 236 L 75 ${st.croppedAnkle ? 309 : 327} L 60 ${
                st.croppedAnkle ? 309 : 327
              } Z`}
              fill={st.pants}
            />
            <line x1="80" y1="208" x2="80" y2="236" stroke={INK} strokeWidth="1.7" />
          </g>
        ) : (
          <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
            <path
              d="M 50 205 L 110 205 L 106 329 L 84 329 L 80 240 L 76 329 L 54 329 Z"
              fill={st.pants}
            />
            <line x1="80" y1="209" x2="80" y2="240" stroke={INK} strokeWidth="1.8" />
          </g>
        )}

        {/* 4. OUTER (FAR) ARM */}
        {pose === 'thinking' ? (
          <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
            <path
              d="M 48 119 C 38 143, 39 169, 49 178 L 96 176 L 96 163 L 58 163 C 54 150, 56 132, 59 119 Z"
              fill={st.jacket}
            />
            <ellipse cx="100" cy="169" rx="6.5" ry="5" fill={st.skin} />
          </g>
        ) : (
          <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
            <path
              d="M 48 118 C 39 143, 38 171, 42 197 L 54 197 C 52 173, 54 148, 59 124 Z"
              fill={st.jacket}
            />
            <path
              d="M 42 197 C 40 206, 44 214, 50 213 C 54 212, 55 204, 53 197 Z"
              fill={st.skin}
            />
          </g>
        )}

        {/* 5. NECK & TORSO */}
        <path
          d="M 73 90 L 73 113 L 88 113 L 88 90 Z"
          fill={st.skin}
          stroke={INK}
          strokeWidth="1.95"
        />
        <path d="M 74 92 Q 80.5 98 87 92 L 87 98 Q 80.5 103 74 98 Z" fill={st.skinShadow} />

        <path
          d={
            st.feminineCut
              ? 'M 71 109 L 50 117 L 53 206 L 107 206 L 110 117 L 90 109 Z'
              : 'M 71 108 L 46 117 L 50 207 L 110 207 L 114 117 L 90 108 Z'
          }
          fill={st.innerTop}
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {st.innerCollar === 'turtleneck' ? (
          <path
            d="M 71 103 L 90 103 L 92 115 L 69 115 Z"
            fill={st.innerTop}
            stroke={INK}
            strokeWidth="1.95"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M 70 110 Q 80.5 121 91 110"
            fill={st.skin}
            stroke={INK}
            strokeWidth="1.95"
          />
        )}

        {st.jacketKind === 'cardigan' && (
          <g fill={st.jacket} stroke={INK} strokeWidth="2" strokeLinejoin="round">
            <path d="M 70 110 L 49 117 C 47 145, 48 176, 50 208 L 71 206 Z" />
            <path d="M 91 110 L 111 117 C 113 145, 113 176, 110 208 L 89 206 Z" />
          </g>
        )}

        {st.jacketKind === 'blazer' && (
          <g fill={st.jacket} stroke={INK} strokeWidth="2" strokeLinejoin="round">
            <path d="M 70 109 L 47 117 L 49 208 L 76 210 L 79 148 Z" />
            <path d="M 91 109 L 113 117 L 111 208 L 83 210 L 80 148 Z" />
            <polygon points="70,109 60,126 67,131 79,148" fill={st.jacketShade} />
            <polygon points="91,109 100,126 93,131 80,148" fill={st.jacketShade} />
          </g>
        )}

        {st.jacketKind === 'overshirt' && (
          <g fill={st.jacket} stroke={INK} strokeWidth="2" strokeLinejoin="round">
            <path d="M 72 109 L 45 117 L 47 210 L 72 211 Z" />
            <path d="M 89 109 L 115 117 L 113 210 L 88 211 Z" />
            <polygon points="72,109 61,121 72,125" fill={st.jacketShade} />
            <polygon points="89,109 100,121 89,125" fill={st.jacketShade} />
            <rect x="52" y="139" width="13" height="14" rx="1.5" fill={st.jacket} stroke={INK} strokeWidth="1.4" />
            <rect x="95" y="139" width="13" height="14" rx="1.5" fill={st.jacket} stroke={INK} strokeWidth="1.4" />
          </g>
        )}

        {/* 6. HEAD, GLASSES, EXPRESSION & HAIR */}
        <ellipse cx="52.5" cy="59" rx="4.8" ry="7.5" fill={st.skin} stroke={INK} strokeWidth="1.95" />
        <ellipse cx="107.5" cy="59" rx="4.2" ry="7" fill={st.skin} stroke={INK} strokeWidth="1.95" />

        <path
          d="M 53 48 C 53 75, 64 93, 81 94 C 97 93, 107 75, 107 48 C 107 28, 95 20, 80 20 C 65 20, 53 28, 53 48 Z"
          fill={st.skin}
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        <ellipse cx="66" cy="68" rx="5.5" ry="3" fill={st.blush} opacity="0.28" />
        <ellipse cx="97" cy="68" rx="5.5" ry="3" fill={st.blush} opacity="0.28" />

        {/* Eyebrows */}
        {pose === 'thinking' ? (
          <g stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none">
            <path d="M 65 46 Q 71 48 77 45" />
            <path d="M 87 45 Q 93 48 99 46" />
          </g>
        ) : pose === 'speaking' ? (
          <g stroke={INK} strokeWidth="2.1" strokeLinecap="round" fill="none">
            <path d="M 64 44 Q 71 40.5 77 43.5" />
            <path d="M 87 43.5 Q 93 40.5 100 44" />
          </g>
        ) : (
          <g stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none">
            <path d="M 64 45.5 Q 71 42.5 77 45" />
            <path d="M 87 45 Q 93 42.5 100 45.5" />
          </g>
        )}

        {/* Eyes */}
        {pose === 'thinking' && !isAudioPlaying ? (
          <g stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none">
            <path d="M 66 57 Q 71.5 60 77 57" />
            <path d="M 87 57 Q 92.5 60 98 57" />
          </g>
        ) : (
          <g>
            <ellipse cx="71.5" cy="57" rx="2.7" ry="3.8" fill={INK} />
            <circle cx="72.4" cy="55.6" r="1" fill="#ffffff" />
            <ellipse cx="92.5" cy="57" rx="2.7" ry="3.8" fill={INK} />
            <circle cx="93.4" cy="55.6" r="1" fill="#ffffff" />
          </g>
        )}

        {/* Glasses */}
        {st.glasses && (
          <g stroke="#364556" strokeWidth="1.6" fill="rgba(255,255,255,0.18)">
            <ellipse cx="71.5" cy="57" rx="8.8" ry="5.6" />
            <ellipse cx="92.5" cy="57" rx="8.8" ry="5.6" />
            <path d="M 80.3 56.5 Q 82 55 83.7 56.5" fill="none" />
            <line x1="53.5" y1="55.5" x2="62.7" y2="56.5" />
            <line x1="101.3" y1="56.5" x2="106.5" y2="55.5" />
          </g>
        )}

        {/* Nose */}
        <path
          d="M 82.5 59.5 L 84.5 66.5 L 81.5 68"
          fill="none"
          stroke={INK}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Mouth */}
        {isAudioPlaying && (pose === 'speaking' || pose === 'thinking') ? (
          <ellipse
            className="pia-char-talk-mouth"
            cx="82.5"
            cy="77.5"
            rx="4.8"
            ry="3.4"
            fill="#d46565"
            stroke={INK}
            strokeWidth="1.75"
          />
        ) : pose === 'thinking' ? (
          <path
            d="M 78 78.5 Q 82.5 76.2 87 78.5"
            fill="none"
            stroke={INK}
            strokeWidth="1.85"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M 76.5 76 Q 82.5 80.5 88.5 75.5"
            fill="none"
            stroke={INK}
            strokeWidth="1.85"
            strokeLinecap="round"
          />
        )}

        {/* Front Hair */}
        {(st.hairStyle === 'bob-wave' || st.hairStyle === 'long-soft') && (
          <g>
            <path
              d="M 48 53 C 47 26, 63 15, 81 15 C 99 15, 112 27, 111 52 C 107 40, 99 33, 90 31 C 85 40, 74 44, 60 44 C 55 46, 51 49, 48 53 Z"
              fill={st.hair}
              stroke={INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M 62 24 Q 80 19 96 25"
              fill="none"
              stroke={st.hairShade}
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.5"
            />
          </g>
        )}

        {st.hairStyle === 'bob-tucked' && (
          <path
            d="M 49 52 C 48 25, 64 15, 81 15 C 98 15, 111 26, 110 51 C 105 39, 96 32, 87 30 C 79 39, 65 44, 52 46 Z"
            fill={st.hair}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}

        {st.hairStyle === 'short-layered' && (
          <path
            d="M 50 51 C 48 25, 63 14, 81 14 C 99 14, 111 25, 109 50 C 105 39, 100 35, 95 41 C 91 34, 85 35, 81 42 C 76 34, 70 35, 65 42 C 60 36, 54 40, 50 51 Z"
            fill={st.hair}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}

        {st.hairStyle === 'short-parted' && (
          <path
            d="M 50 51 C 49 25, 64 15, 81 15 C 98 15, 110 26, 109 50 C 104 37, 94 31, 84 31 C 77 38, 64 42, 51 46 Z"
            fill={st.hair}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}

        {st.hairStyle === 'curly' && (
          <path
            d="M 50 48 C 52 24, 66 15, 81 15 C 96 15, 108 24, 109 48 C 101 37, 92 35, 84 38 C 75 34, 62 36, 50 48 Z"
            fill={st.hair}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}

        {/* 7. INNER (FOREGROUND) ARM */}
        {pose === 'thinking' && (
          <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
            <path
              d="M 103 118 C 113 138, 113 166, 102 174 C 95 168, 90 138, 86 104 L 96 102 C 100 128, 102 146, 103 152 C 104 142, 101 128, 97 118 Z"
              fill={st.jacket}
            />
            <path
              d="M 81 97 C 81 90, 91 89, 93 96 C 95 102, 88 106, 83 103 Z"
              fill={st.skin}
            />
          </g>
        )}

        {pose === 'speaking' && (
          <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
            <path
              d="M 106 117 C 116 136, 119 154, 126 146 L 120 137 C 115 142, 112 130, 108 117 Z"
              fill={st.jacket}
            />
            <path
              d="M 121 138 C 126 132, 134 135, 132 143 C 130 148, 124 148, 121 144 Z"
              fill={st.skin}
            />
          </g>
        )}

        {pose === 'idle' && (
          <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
            <path
              d="M 106 117 C 117 138, 118 162, 103 184 L 95 177 C 105 160, 104 140, 99 121 Z"
              fill={st.jacket}
            />
            <path
              d="M 96 178 C 89 181, 87 188, 93 191 C 98 193, 103 188, 102 182 Z"
              fill={st.skin}
            />
          </g>
        )}
      </g>
    </svg>
  );
};
