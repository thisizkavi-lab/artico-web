import { ieltsPath } from './ieltsNavigation'

function IeltsCardIcon({ id }) {
  switch (id) {
    case 'overview':
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <polygon points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2" />
        </svg>
      )
    case 'listening':
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
          <rect x="3" y="13" width="3.5" height="6" rx="1.5" />
          <rect x="17.5" y="13" width="3.5" height="6" rx="1.5" />
          <path d="M9.5 14.5v3M12 12.5v5M14.5 14.5v3" />
        </svg>
      )
    case 'reading':
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3.5 5.5A2.5 2.5 0 0 1 6 3h4.5A2.5 2.5 0 0 1 13 5.5V19a2 2 0 0 0-2-2H5.5a2 2 0 0 1-2-2V5.5Z" />
          <path d="M20.5 5.5A2.5 2.5 0 0 0 18 3h-4.5A2.5 2.5 0 0 0 11 5.5V19a2 2 0 0 1 2-2h5.5a2 2 0 0 0 2-2V5.5Z" />
          <path d="M6.5 7.5h2M6.5 11h2M15.5 7.5h2M15.5 11h2" />
        </svg>
      )
    case 'writing':
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M13 3.5H6.5A2.5 2.5 0 0 0 4 6v12a2.5 2.5 0 0 0 2.5 2.5h11A2.5 2.5 0 0 0 20 18v-5.5" />
          <path d="M8 9h4M8 13h3M8 16.5h4" />
          <path d="M18.6 3.9a1.8 1.8 0 0 1 2.5 2.5l-6.6 6.6-3.2.8.8-3.2 6.5-6.7Z" />
        </svg>
      )
    case 'speaking':
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5.5 11a6.5 6.5 0 0 0 13 0" />
          <path d="M12 17.5V21M9 21h6" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="5" y="4.5" width="14" height="16.5" rx="2.2" />
          <path d="M9 4.5V3.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 3.5v1" />
          <path d="M8.5 10.5l1.2 1.2 2.3-2.3M14 10.5h2M8.5 15l1.2 1.2 2.3-2.3M14 15h2" />
        </svg>
      )
  }
}

const HOME_CARDS = [
  { id: 'overview', title: 'Everything about IELTS', wide: true },
  { id: 'listening', title: 'Listening', wide: false },
  { id: 'reading', title: 'Reading', wide: false },
  { id: 'writing', title: 'Writing', wide: false },
  { id: 'speaking', title: 'Speaking', wide: false },
  { id: 'mock', title: 'Mock Tests', wide: true },
]

export default function IeltsHomeDirectory({ mode = 'study' }) {
  const isPractice = mode === 'practice'

  return (
    <div className="ivg-navwrap">
      <h1
        className="ivg-home-h1"
        aria-label={isPractice ? 'IELTS Practice' : 'IELTS Academic'}
      >
        IELTS
      </h1>

      <nav className="cn-directory ivg-tilegrid" aria-label="IELTS sections">
        {HOME_CARDS.map((card) => {
          const href =
            '#' +
            (card.id === 'overview'
              ? isPractice
                ? ieltsPath('overview', 'practice')
                : ieltsPath('overview', 'study')
              : ieltsPath(card.id, card.id === 'mock' ? 'practice' : mode))

          return (
            <a
              key={card.id}
              href={href}
              className={`cn-card cn-blue ivg-navtile${card.wide ? ' cn-wide ivg-wide' : ''}`}
            >
              <span className="ivg-glyph" aria-hidden="true">
                <IeltsCardIcon id={card.id} />
              </span>
              <span className="ivg-grow">
                <strong>{card.title}</strong>
              </span>
              <svg
                className="ivg-chevron"
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m9 6 6 6-6 6" />
              </svg>
            </a>
          )
        })}
      </nav>
    </div>
  )
}
