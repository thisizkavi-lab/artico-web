// Tiny pen-and-gouache stamps for the desk. Each represents an activity rather
// than using a generic book on every row; no illustration bundle is imported.

const ink = '#243741'
const paper = '#fff2d0'
const coral = '#e8927f'
const blue = '#7cafe6'
const gold = '#efc270'
const mint = '#80b697'

function Compass() {
  return <>
    <path fill={coral} d="M16.6 7.2V5.5q0-2.5 3.4-2.5t3.4 2.5v1.7Z" />
    <circle cx="20" cy="22" r="14" fill={gold} />
    <circle cx="20" cy="22" r="10.4" fill={paper} />
    <path d="M20 12v2m0 16v2m-10-10h2m16 0h2" />
    <path d="M25.3 15.8 22 24l-7.3 4.8L18 20Z" fill={mint} />
    <path d="m25.3 15.8-3.3 8.2-4-4Z" fill={coral} />
  </>
}
function Words() {
  return <>
    <path fill={blue} d="M5 12q9-2 15 4 7-6 15-4v20q-8-2-15 4-6-6-15-4Z" />
    <path fill={paper} d="M7 10q8-1 13 4 6-5 13-4v18q-9 0-13 4-5-4-13-4Z" />
    <path d="M20 14v18m-10-8 3-9 4 9m-5-4h4m8-3q3-2 6-2m-6 7q3-2 6-2" />
    <path fill={coral} d="M26 10v10l2-2 2 1v-10Z" />
  </>
}
function Saved() {
  return <>
    <rect x="8" y="8" width="24" height="27" rx="3" fill={blue} />
    <path d="M13 7h15v27l-7.5-4.7-7.5 4.7Z" fill={coral} />
    <path d="m21 13 1.5 4.3 4.4 1.4-4.4 1.5-1.5 4.4-1.4-4.4-4.4-1.5 4.4-1.4Z" fill={paper} strokeWidth="1.15" />
  </>
}
function Connect() {
  return <>
    <path d="M15 16h16a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3h-2.5v4.5l-5-4.5H15a3 3 0 0 1-3-3V19a3 3 0 0 1 3-3Z" fill={mint} />
    <path d="M8.5 8h16a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3h-7.8l-5.2 4.5v-4.5H8.5a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3Z" fill={paper} />
    <path d="M11 13.8h11M11 17.6h7.2" />
  </>
}

const artwork = { orientation: Compass, words: Words, saved: Saved, connect: Connect }

export default function HomeDeskArtwork({ kind }) {
  const Art = artwork[kind]
  if (!Art) return null
  return <span className="ah-desk-art" data-desk-art={kind} aria-hidden="true">
    <svg viewBox="0 0 40 40" focusable="false" fill="none"
      stroke={ink} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><Art /></svg>
  </span>
}
