// Exact visual media assets ported from the Artico Interviews prototype.
const BASE = import.meta.env?.BASE_URL ?? "/"
const resolve = (rel) => (rel ? `${BASE}${rel}` : undefined)
const RAW_HERO = {
  "width": 990,
  "height": 660,
  "bleed": false,
  "src": "assets/interviews/hero.webp",
  "videoSrc": "assets/interviews/hero.webm"
}
const RAW_CARDS = {
  "jobs": {
    "width": 784,
    "height": 400,
    "src": "assets/interviews/cards/jobs.webp",
    "videoSrc": "assets/interviews/cards/jobs.webm"
  },
  "academia": {
    "width": 720,
    "height": 480,
    "src": "assets/interviews/cards/academia.webp",
    "videoSrc": "assets/interviews/cards/academia.webm"
  },
  "builder": {
    "width": 408,
    "height": 328,
    "src": "assets/interviews/cards/builder.webp",
    "videoSrc": "assets/interviews/cards/builder.webm"
  },
  "cv": {
    "width": 400,
    "height": 320,
    "src": "assets/interviews/cards/cv.webp",
    "videoSrc": "assets/interviews/cards/cv.webm"
  },
  "letter": {
    "width": 400,
    "height": 320,
    "src": "assets/interviews/cards/letter.webp",
    "videoSrc": "assets/interviews/cards/letter.webm"
  },
  "sop": {
    "width": 720,
    "height": 480,
    "src": "assets/interviews/cards/sop.webp",
    "videoSrc": "assets/interviews/cards/sop.webm"
  },
  "studio": {
    "width": 320,
    "height": 256,
    "src": "assets/interviews/cards/studio.webp",
    "videoSrc": "assets/interviews/cards/studio.webm"
  },
  "dialogue": {
    "width": 800,
    "height": 450,
    "src": "assets/interviews/overview/dialogue.webp",
    "videoSrc": "assets/interviews/overview/dialogue.webm"
  },
  "rehearse": {
    "width": 576,
    "height": 324,
    "src": "assets/interviews/overview/rehearse.webp",
    "videoSrc": "assets/interviews/overview/rehearse.webm"
  }
}

export const INTERVIEW_HERO_ASSET = {
  ...RAW_HERO,
  src: resolve(RAW_HERO.src),
  videoSrc: resolve(RAW_HERO.videoSrc),
}

export const INTERVIEW_CARD_ASSETS = Object.fromEntries(
  Object.entries(RAW_CARDS).map(([k, v]) => [
    k,
    { ...v, src: resolve(v.src), videoSrc: resolve(v.videoSrc) },
  ])
)

export const STUDIO_AVATAR_POSTER = resolve("assets/interviews/studio-avatar-poster.webp")
