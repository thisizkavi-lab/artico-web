import React from 'react'

export type NotesIconName =
  | 'notepad'
  | 'grip'
  | 'plus'
  | 'list'
  | 'external'
  | 'minimize'
  | 'close'
  | 'pin'
  | 'pinFilled'
  | 'trash'
  | 'search'
  | 'palette'
  | 'check'
  | 'copy'
  | 'arrowLeft'
  | 'arrowUpRight'

export function NotesIcon({ name, size = 16 }: { name: NotesIconName; size?: number }) {
  const paths: Record<NotesIconName, React.ReactNode> = {
    notepad: (
      <>
        <path d="M7 3.5h8.2L19.5 7.8V19a1.8 1.8 0 0 1-1.8 1.8H7A1.8 1.8 0 0 1 5.2 19V5.3A1.8 1.8 0 0 1 7 3.5Z" />
        <path d="M14.8 3.5V8h4.5" />
        <path d="M8.5 11.5h7M8.5 15.2h4.8" />
      </>
    ),
    grip: <path d="M9 5v14M15 5v14" strokeDasharray=".1 4.5" strokeWidth="2.4" />,
    plus: <path d="M12 5.5v13M5.5 12h13" />,
    list: (
      <>
        <path d="M8.5 7h10M8.5 12h10M8.5 17h10" />
        <circle cx="5" cy="7" r=".8" fill="currentColor" stroke="none" />
        <circle cx="5" cy="12" r=".8" fill="currentColor" stroke="none" />
        <circle cx="5" cy="17" r=".8" fill="currentColor" stroke="none" />
      </>
    ),
    external: (
      <>
        <path d="M14 5h5v5" />
        <path d="M10 14 19 5" />
        <path d="M19 13.5V18a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V6.5A1.5 1.5 0 0 1 6 5h4.5" />
      </>
    ),
    minimize: <path d="M6 12h12" />,
    close: <path d="m6.5 6.5 11 11m0-11-11 11" />,
    pin: (
      <>
        <path d="m14.8 4.2 5 5-1.7 1.7-1.4-.5-3.3 3.3.5 2.7-1.4 1.4-3.2-3.2L5 19l4.4-4.3-3.2-3.2 1.4-1.4 2.7.5 3.3-3.3-.5-1.4 1.7-1.7Z" />
      </>
    ),
    pinFilled: (
      <>
        <path
          d="m14.8 4.2 5 5-1.7 1.7-1.4-.5-3.3 3.3.5 2.7-1.4 1.4-3.2-3.2L5 19l4.4-4.3-3.2-3.2 1.4-1.4 2.7.5 3.3-3.3-.5-1.4 1.7-1.7Z"
          fill="currentColor"
          fillOpacity="0.22"
        />
      </>
    ),
    trash: (
      <>
        <path d="M5 7h14M9.5 7V5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2" />
        <path d="M7.5 7 8.3 18.4A1.6 1.6 0 0 0 9.9 20h4.2a1.6 1.6 0 0 0 1.6-1.6L16.5 7" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.6 15.6 4.4 4.4" />
      </>
    ),
    palette: (
      <>
        <circle cx="12" cy="12" r="8.2" />
        <circle cx="9.2" cy="10.3" r="1.1" fill="currentColor" stroke="none" />
        <circle cx="12.5" cy="8.5" r="1.1" fill="currentColor" stroke="none" />
        <circle cx="15.3" cy="11.2" r="1.1" fill="currentColor" stroke="none" />
        <circle cx="10.3" cy="14.2" r="1.1" fill="currentColor" stroke="none" />
      </>
    ),
    check: <path d="m5.5 12 4.3 4.2 8.7-8.7" />,
    copy: (
      <>
        <rect x="8.5" y="8.5" width="11" height="11" rx="2" />
        <path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" />
      </>
    ),
    arrowLeft: <path d="M19 12H5m6-6-6 6 6 6" />,
    arrowUpRight: <path d="M7 17 17 7M9 7h8v8" />,
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}
