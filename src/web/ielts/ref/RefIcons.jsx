/**
 * Minimal crisp inline SVG icons matching the Artico IELTS reference iconography.
 * Avoids adding external icon package dependencies.
 */
import React from 'react'

function Svg({ size = 20, className = '', fill = 'none', children, ...rest }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`lucide ${className}`.trim()}
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  )
}

export function IconArrowRight(p) {
  return <Svg {...p}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></Svg>
}

export function IconArrowLeft(p) {
  return <Svg {...p}><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></Svg>
}

export function IconChevronLeft(p) {
  return <Svg {...p}><path d="m15 18-6-6 6-6" /></Svg>
}

export function IconChevronRight(p) {
  return <Svg {...p}><path d="m9 18 6-6-6-6" /></Svg>
}

export function IconChevronDown(p) {
  return <Svg {...p}><path d="m6 9 6 6 6-6" /></Svg>
}

export function IconCheck(p) {
  return <Svg {...p}><path d="M20 6 9 17l-5-5" /></Svg>
}

export function IconX(p) {
  return <Svg {...p}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></Svg>
}

export function IconPlus(p) {
  return <Svg {...p}><path d="M5 12h14" /><path d="M12 5v14" /></Svg>
}

export function IconMinus(p) {
  return <Svg {...p}><path d="M5 12h14" /></Svg>
}

export function IconPlay({ fill = 'currentColor', ...p }) {
  return <Svg fill={fill} className={`lucide-play ${p.className || ''}`} {...p}><polygon points="6 3 20 12 6 21 6 3" /></Svg>
}

export function IconPause({ fill = 'currentColor', ...p }) {
  return <Svg fill={fill} {...p}><rect x="14" y="4" width="4" height="16" rx="1" /><rect x="6" y="4" width="4" height="16" rx="1" /></Svg>
}

export function IconSquare({ fill = 'currentColor', ...p }) {
  return <Svg fill={fill} {...p}><rect width="14" height="14" x="5" y="5" rx="2" /></Svg>
}

export function IconRotateCcw(p) {
  return <Svg {...p}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></Svg>
}

export function IconRepeat(p) {
  return <Svg {...p}><path d="m17 2 4 4-4 4" /><path d="M3 11v-1a4 4 0 0 1 4-4h14" /><path d="m7 22-4-4 4-4" /><path d="M21 13v1a4 4 0 0 1-4 4H3" /></Svg>
}

export function IconVolume2(p) {
  return <Svg {...p}><path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /><path d="M16 9a5 5 0 0 1 0 6" /><path d="M19.364 18.364a9 9 0 0 0 0-12.728" /></Svg>
}

export function IconNotebook(p) {
  return <Svg {...p}><path d="M2 6h4" /><path d="M2 10h4" /><path d="M2 14h4" /><path d="M2 18h4" /><rect width="16" height="20" x="4" y="2" rx="2" /><path d="M16 2v20" /></Svg>
}

export function IconBookmark(p) {
  return <Svg {...p}><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" /></Svg>
}

export function IconTrash(p) {
  return <Svg {...p}><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></Svg>
}

export function IconExternalLink(p) {
  return <Svg {...p}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></Svg>
}

export function IconFlag(p) {
  return <Svg {...p}><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" /><line x1="4" x2="4" y1="22" y2="15" /></Svg>
}

export function IconHeadphones(p) {
  return <Svg {...p}><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" /></Svg>
}

export function IconBookOpen(p) {
  return <Svg {...p}><path d="M12 7v14" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" /></Svg>
}

export function IconPenLine(p) {
  return <Svg {...p}><path d="M12 20h9" /><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" /></Svg>
}

export function IconMessageCircle(p) {
  return <Svg {...p}><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></Svg>
}

export function IconMic(p) {
  return <Svg {...p}><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" x2="12" y1="19" y2="22" /></Svg>
}

export function IconCompass(p) {
  return <Svg {...p}><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></Svg>
}

export function IconClipboardCheck(p) {
  return <Svg {...p}><rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="m9 14 2 2 4-4" /></Svg>
}

export function IconClock(p) {
  return <Svg {...p}><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></Svg>
}

export function IconGraduationCap(p) {
  return <Svg {...p}><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /><path d="M22 10v6" /><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" /></Svg>
}

export function IconBriefcase(p) {
  return <Svg {...p}><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /><rect width="20" height="14" x="2" y="6" rx="2" /></Svg>
}

export function IconInfo(p) {
  return <Svg {...p}><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></Svg>
}

export function IconCalendar(p) {
  return <Svg {...p}><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></Svg>
}

export function IconIdCard(p) {
  return <Svg {...p}><path d="M16 10h2" /><path d="M16 14h2" /><path d="M6.17 15a3 3 0 0 1 5.66 0" /><circle cx="9" cy="11" r="2" /><rect x="2" y="5" width="20" height="14" rx="2" /></Svg>
}

export function IconHighlighter(p) {
  return <Svg {...p}><path d="m9 11-6 6v3h9l3-3" /><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4" /></Svg>
}

export function IconLightbulb(p) {
  return <Svg {...p}><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6" /><path d="M10 22h4" /></Svg>
}

export function IconMaximize(p) {
  return <Svg {...p}><polyline points="15 3 21 3 21 9" /><polyline points="9 21 3 21 3 15" /><line x1="21" x2="14" y1="3" y2="10" /><line x1="3" x2="10" y1="21" y2="14" /></Svg>
}

export function IconMinimize(p) {
  return <Svg {...p}><polyline points="4 14 10 14 10 20" /><polyline points="20 10 14 10 14 4" /><line x1="14" x2="21" y1="10" y2="3" /><line x1="3" x2="10" y1="21" y2="14" /></Svg>
}

export function IconCaptions(p) {
  return <Svg {...p}><rect width="18" height="14" x="3" y="5" rx="2" ry="2" /><path d="M7 15h4M15 15h2M7 11h2M13 11h4" /></Svg>
}

export function IconVideo(p) {
  return <Svg {...p}><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" /><rect x="2" y="6" width="14" height="12" rx="2" /></Svg>
}

export function IconSparkles(p) {
  return <Svg {...p}><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" /></Svg>
}

export function IconAlertCircle(p) {
  return <Svg {...p}><circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" /></Svg>
}

export function IconFileText(p) {
  return <Svg {...p}><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" /></Svg>
}

export function IconTrendingUp(p) {
  return <Svg {...p}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></Svg>
}

export function IconBarChart(p) {
  return <Svg {...p}><line x1="12" x2="12" y1="20" y2="10" /><line x1="18" x2="18" y1="20" y2="4" /><line x1="6" x2="6" y1="20" y2="16" /></Svg>
}

export function IconArrowUp(p) {
  return <Svg {...p}><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></Svg>
}

export function IconArrowDown(p) {
  return <Svg {...p}><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></Svg>
}

export function IconAudioLines(p) {
  return <Svg {...p}><path d="M2 10v3" /><path d="M6 6v11" /><path d="M10 3v18" /><path d="M14 8v7" /><path d="M18 5v13" /><path d="M22 10v3" /></Svg>
}

export const SKILL_ICON_MAP = {
  listening: IconHeadphones,
  reading: IconBookOpen,
  writing: IconPenLine,
  speaking: IconMessageCircle,
}
