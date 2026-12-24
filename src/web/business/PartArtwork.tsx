// Bespoke minimal editorial SVG artwork for Business English Parts 1-6.
// Matches Social Fluency PartArtwork and Artico's warm ink palette.

import React from 'react'
import type { BusinessPartId } from './types'

export function BusinessPartArtwork({ partId }: { partId: BusinessPartId }) {
  return (
    <span className={`bz-part-art is-p${partId}`} aria-hidden="true">
      {partId === 1 && (
        <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
          <rect x="6" y="8" width="20" height="14" rx="4" fill="#305cc1" fillOpacity="0.16" stroke="#192f36" strokeWidth="1.9" />
          <path d="M11 13.5h10M11 17.5h6.5" stroke="#192f36" strokeWidth="1.7" strokeLinecap="round" />
          <rect x="14" y="19" width="20" height="13" rx="4" fill="#fcfaf5" stroke="#192f36" strokeWidth="1.9" />
          <path d="M19 25.5l2.7 2.5 5.3-5.2" stroke="#258163" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {partId === 2 && (
        <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
          <circle cx="14" cy="15" r="4.5" fill="#258163" fillOpacity="0.18" stroke="#192f36" strokeWidth="1.9" />
          <path d="M7.5 29c1-4.3 3.3-6.5 6.5-6.5s5.5 2.2 6.5 6.5" stroke="#192f36" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="27" cy="17" r="3.8" fill="#ffb527" fillOpacity="0.28" stroke="#192f36" strokeWidth="1.8" />
          <path d="M22.5 29c.8-3.4 2.3-5.2 4.8-5.2 2.5 0 4.2 1.8 5 5.2" stroke="#192f36" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M23 9.5c2.2-.8 4.6-.4 6.2 1.1" stroke="#305cc1" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )}
      {partId === 3 && (
        <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
          <circle cx="20" cy="20" r="12" fill="#6f3ca8" fillOpacity="0.12" stroke="#192f36" strokeWidth="1.9" />
          <ellipse cx="20" cy="20" rx="5.5" ry="12" stroke="#192f36" strokeWidth="1.5" />
          <path d="M8.5 20h23M10.5 14h19M10.5 26h19" stroke="#192f36" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="29" cy="11" r="3.2" fill="#e34e2d" />
        </svg>
      )}
      {partId === 4 && (
        <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
          <rect x="9" y="7" width="22" height="26" rx="4" fill="#ffb527" fillOpacity="0.2" stroke="#192f36" strokeWidth="1.9" />
          <path d="M14 14h12" stroke="#e34e2d" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M14 20h12M14 25h8" stroke="#192f36" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )}
      {partId === 5 && (
        <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
          <rect x="7" y="13" width="26" height="18" rx="4" fill="#e34e2d" fillOpacity="0.15" stroke="#192f36" strokeWidth="1.9" />
          <path d="M15 13v-2.5a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3V13" stroke="#192f36" strokeWidth="1.9" />
          <path d="M7.5 21h25" stroke="#192f36" strokeWidth="1.6" />
          <rect x="17.5" y="18.5" width="5" height="5" rx="1.4" fill="#ffb527" stroke="#192f36" strokeWidth="1.6" />
        </svg>
      )}
      {partId === 6 && (
        <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
          <rect x="9" y="22" width="5" height="9" rx="1.5" fill="#305cc1" fillOpacity="0.25" stroke="#192f36" strokeWidth="1.7" />
          <rect x="17.5" y="16" width="5" height="15" rx="1.5" fill="#258163" fillOpacity="0.25" stroke="#192f36" strokeWidth="1.7" />
          <rect x="26" y="10" width="5" height="21" rx="1.5" fill="#ffb527" fillOpacity="0.4" stroke="#192f36" strokeWidth="1.7" />
          <path d="M9 15l8-4 8-3 5-1" stroke="#e34e2d" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  )
}
