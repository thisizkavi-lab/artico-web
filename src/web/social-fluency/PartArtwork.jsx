// Artico's ink-and-paper illustrations reduced to five distinct silhouettes.
// The two speakers, tote, books, globe, and lilac nib still read at 28 px.
const ink = '#20313b'
const paper = '#fff5d8'

function Talk() {
  return <>
    <path fill={paper} d="M13.5 5.1h13q2.5 0 2.5 2.5v5.6q0 2.2-2.3 2.2H21L16.9 18v-2.6h-3.4q-2.5 0-2.5-2.3V7.6q0-2.5 2.5-2.5Z" />
    <path d="M16.9 10.5h6.2" stroke="#c45548" strokeWidth="1.55" strokeDasharray=".2 3" />
    <path fill="#649be2" d="M4.2 34.8q.8-6 6.4-7.1 5.7.4 7 7.1Z" />
    <path fill="#f5c193" d="M5.5 23.5q.2-5.8 4.9-5.8 4.5-.1 5 5.1l2 2.5-2.2 1.2-.3 2.4-3 1.1v1.3H8.7l-.4-2.6q-2.8-1.8-2.8-5.2Z" strokeWidth="1.38" />
    <path fill={ink} d="M5.5 23.6Q3 20 6.3 17.9q1.1-3 4.1-1.9 4.8-.2 5.4 4.7-3.7 1.1-5.3-1.8-.6 3.2-5 4.7Z" strokeWidth="1.05" />
    <path fill="#e7a944" d="M22.6 34.8q1.1-5.7 6.5-7.1 5.7.2 6.8 7.1Z" />
    <path fill="#c98b69" d="M34.2 23.5q-.2-5.8-4.9-5.8-4.5-.1-5 5.1l-2 2.5 2.2 1.2.3 2.4 3 1.1v1.3H31l.4-2.6q2.8-1.8 2.8-5.2Z" strokeWidth="1.38" />
    <path fill={ink} d="M24 22q-.5-5.3 3.3-5.5 3.1-2.4 5.5.7 3.3.4 2.5 4.8-1.6 2.2-4.4.4-1.6.8-4.1-1.5-.7 1.6-2.8 1.1Z" strokeWidth="1.05" />
    <circle cx="12.8" cy="23.6" r=".7" fill={ink} stroke="none" />
    <circle cx="27" cy="23.6" r=".7" fill={ink} stroke="none" />
  </>
}

function Errands() {
  return <>
    <path fill={paper} d="m22 11.3 3.6-6.1q1.4-2.3 3.6-1 2.4 1.4 1.2 3.8l-3 7.1Z" />
    <path d="m25.5 7.8 1.8 1.4" stroke="#856338" strokeWidth="1.2" />
    <path fill="#68a584" d="M18.7 13.5Q11 12.6 10.6 6.1q6.9-.5 8.7 6.8Q19 8 25 7q1 5.5-5 7.7Z" />
    <path fill="#dc744e" d="M9.6 12.6h20.1l5 5.1-2 15.2a2.5 2.5 0 0 1-2.7 2.3H11.2q-2.8 0-3.1-2.7L6.7 17Z" />
    <path fill="#f2b970" d="M6.8 16.8h22.4l-1.5 15.9q-.1 2.4-3 2.4H11.4q-3 0-3.2-2.6Z" />
    <path d="M13.8 18.4v3.3q0 3.8 3.7 3.8t3.7-3.8v-3.4" strokeWidth="1.6" />
    <path d="M11.3 31.5h11.5" stroke="#ffe1a6" strokeWidth="1.2" />
  </>
}

function Work() {
  return <>
    <path fill="#447aaf" d="M7 21.5h25.5l1.8 9.3L31 34H7q-3 0-3-3v-6.2q0-3.3 3-3.3Z" />
    <path fill={paper} d="M8 24h24.9l.6 5.9H8a2.95 2.95 0 0 1 0-5.9Z" />
    <path fill="#bd715b" d="M11.4 11.5h20.4l1.6 7.2-2.6 3.7H11.4q-3.4 0-3.4-3.2v-4.6q0-3.1 3.4-3.1Z" />
    <path fill={paper} d="M12.1 14h20.2l.5 4.7H12.1a2.35 2.35 0 0 1 0-4.7Z" />
    <path fill="#f5bd58" d="m22.7 17.9 4.4-.2.7 8.5-2.4-1.6L23 26Z" strokeWidth="1.3" />
    <path fill="#f5bd58" d="m13 8.8 15.5-3.3 3.2 1.1-2.4 2.5-15.5 3.3-2.8-.9Z" />
    <path d="m27.4 5.8.7 3.6" strokeWidth="1.1" />
  </>
}

function World() {
  return <>
    <path d="M27.9 6.2a13.7 13.7 0 0 1-15 22.9M21.9 32.2v2.3" stroke="#24363f" strokeWidth="2.5" />
    <circle cx="20.8" cy="17" r="12" fill="#6ba1ea" />
    <path fill="#78b88c" d="m15.8 6.1 2.8 4.2-.6 3.4 4.1 1.5-2.2 3.2.6 3.7-4.3 4.6-3-4.7.2-3.9-4.1-3.8 1.6-4.1Z" strokeWidth="1.0" />
    <path fill="#78b88c" d="m31.6 12.2-4.7-1.4-2.2 3.5 1.9 3.1 3.9-.3 1.8 2.4Z" strokeWidth="1.0" />
    <path d="M10.6 16.3q7.2-1.2 20.4 3.1M17 7.2q8 7.5 7.5 19.3" stroke="#c5def8" strokeWidth="1.1" opacity=".85" />
    <path fill="#f4c164" d="M14 35.8q.6-3.6 7.2-3.6t7.2 3.6Z" />
  </>
}

function Expression() {
  return <>
    <path fill="#f0a085" d="M7 7h16.1q2.8 0 2.8 2.8v9.5q0 2.9-2.9 2.9h-6.5l-5.9 4.4v-4.4H7q-3 0-3-2.9V9.8Q4 7 7 7Z" />
    <path d="M9.8 14.1q.4-2.1 2-2.1.9.2 1.1 1.5-.3 3-2.9 3.6m6.4-3q.3-2.1 1.9-2.1 1 .2 1.1 1.5-.2 3-2.8 3.6" stroke="#6d352f" strokeWidth="1.25" />
    <path fill="#9c94dd" d="m25.2 18.7 9 5.3-3.4 6.4-12.9 5 1.3-13.5Z" />
    <path fill="#eeecff" d="m27.2 17.2 1.7-3.2 7.3 4.4-1.8 3.2Z" />
    <path d="m17.9 35.4 7.1-7.8" strokeWidth="1.3" />
    <circle cx="25.6" cy="26.7" r="1.65" fill="#fdf4d3" strokeWidth="1.15" />
  </>
}

const parts = { I: Talk, II: Errands, III: Work, IV: World, V: Expression }

export default function PartArtwork({ part }) {
  const Art = parts[part]
  if (!Art) return null
  return <span className="rl-part-art" aria-hidden="true" data-part={part}>
    <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"
      fill="none" stroke={ink} strokeWidth="1.62" strokeLinecap="round" strokeLinejoin="round">
      <Art />
    </svg>
  </span>
}
