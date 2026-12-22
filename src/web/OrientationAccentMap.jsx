import { useEffect, useRef, useState } from 'react'
import mapData from './orientationWorldMapData.json'
import { triggerIOSHaptic } from './iosCourseHost'

export const WORLD_ACCENTS = [
  {
    id: 'us',
    country: 'us',
    en: 'General American',
    regionEn: 'United States · Midwest',
    ja: '一般アメリカ英語',
    regionJa: 'アメリカ中西部',
    geo: [265, 114],
    pin: [265, 114],
    model: true,
  },
  {
    id: 'nyc',
    country: 'us',
    en: 'New York',
    regionEn: 'New York City, US',
    ja: 'ニューヨーク英語',
    regionJa: 'アメリカ・ニューヨーク',
    geo: [329, 111],
    pin: [364, 112],
  },
  {
    id: 'boston',
    country: 'us',
    en: 'Boston',
    regionEn: 'Massachusetts, US',
    ja: 'ボストン英語',
    regionJa: 'アメリカ・マサチューセッツ',
    geo: [336, 102],
    pin: [366, 84],
  },
  {
    id: 'south-carolina',
    country: 'us',
    en: 'South Carolina',
    regionEn: 'Charleston, US',
    ja: 'サウスカロライナ英語',
    regionJa: 'アメリカ・チャールストン',
    geo: [315, 134],
    pin: [348, 141],
  },
  {
    id: 'aae',
    country: 'us',
    en: 'African American English',
    regionEn: 'Atlanta & nationwide, US',
    ja: 'アフリカ系アメリカ英語',
    regionJa: 'アメリカ各地（アトランタほか）',
    geo: [295, 139],
    pin: [295, 139],
  },
  {
    id: 'texas',
    country: 'us',
    en: 'Texas',
    regionEn: 'Austin, US',
    ja: 'テキサス英語',
    regionJa: 'アメリカ・テキサス',
    geo: [252, 146],
    pin: [252, 146],
  },
  {
    id: 'canadian',
    country: 'ca',
    en: 'Canadian',
    regionEn: 'Toronto, Canada',
    ja: 'カナダ英語',
    regionJa: 'カナダ・トロント',
    geo: [286, 66],
    pin: [286, 66],
  },
  {
    id: 'uk',
    country: 'gb',
    en: 'British',
    regionEn: 'Southern England',
    ja: 'イギリス英語',
    regionJa: 'イングランド南部',
    geo: [497, 81],
    pin: [515, 89],
  },
  {
    id: 'scottish',
    country: 'gb',
    en: 'Scottish',
    regionEn: 'Glasgow, Scotland',
    ja: 'スコットランド英語',
    regionJa: 'スコットランド',
    geo: [491, 61],
    pin: [492, 45],
  },
  {
    id: 'irish',
    country: 'ie',
    en: 'Irish',
    regionEn: 'Dublin, Ireland',
    ja: 'アイルランド英語',
    regionJa: 'アイルランド',
    geo: [481, 76],
    pin: [459, 76],
  },
  {
    id: 'nigerian',
    country: 'ng',
    en: 'Nigerian',
    regionEn: 'Lagos, Nigeria',
    ja: 'ナイジェリア英語',
    regionJa: 'ナイジェリア',
    geo: [520, 221],
    pin: [520, 221],
  },
  {
    id: 'south-african',
    country: 'za',
    en: 'South African',
    regionEn: 'Cape Town, South Africa',
    ja: '南アフリカ英語',
    regionJa: '南アフリカ',
    geo: [560, 361],
    pin: [560, 361],
  },
  {
    id: 'indian',
    country: 'in',
    en: 'Indian',
    regionEn: 'India',
    ja: 'インド英語',
    regionJa: 'インド',
    geo: [708, 176],
    pin: [708, 176],
  },
  {
    id: 'singaporean',
    country: 'sg',
    en: 'Singaporean',
    regionEn: 'Singapore',
    ja: 'シンガポール英語',
    regionJa: 'シンガポール',
    geo: [783, 250],
    pin: [783, 250],
  },
  {
    id: 'australian',
    country: 'au',
    en: 'Australian',
    regionEn: 'Sydney, Australia',
    ja: 'オーストラリア英語',
    regionJa: 'オーストラリア',
    geo: [849, 342],
    pin: [849, 342],
  },
  {
    id: 'nz',
    country: 'nz',
    en: 'New Zealand',
    regionEn: 'Auckland, New Zealand',
    ja: 'ニュージーランド英語',
    regionJa: 'ニュージーランド',
    geo: [915, 398],
    pin: [915, 398],
  },
]

const COUNTRY_DEFAULT_ACCENT = {
  us: 'us',
  gb: 'uk',
  ie: 'irish',
  ca: 'canadian',
  ng: 'nigerian',
  za: 'south-african',
  in: 'indian',
  sg: 'singaporean',
  au: 'australian',
  nz: 'nz',
}

const ACCENT_BY_ID = Object.fromEntries(WORLD_ACCENTS.map((item) => [item.id, item]))
const COUNTRY_ENTRIES = Object.entries(mapData.countries)

// Cropped cleanly around inhabited continents (North America through New Zealand)
const VIEW_X = 122
const VIEW_Y = 14
const VIEW_W = 842
const VIEW_H = 428

function tooltipStyle([x, y]) {
  const pctX = ((x - VIEW_X) / VIEW_W) * 100
  const pctY = ((y - VIEW_Y) / VIEW_H) * 100
  const align = pctX < 18 ? 'left' : pctX > 82 ? 'right' : 'center'
  const vertical = pctY < 22 ? 'below' : 'above'
  return {
    left: `${pctX.toFixed(2)}%`,
    top: `${pctY.toFixed(2)}%`,
    align,
    vertical,
  }
}

export default function OrientationAccentMap({
  sentence,
  hint,
  modelTag,
  errorText,
  mapAriaLabel,
  prevLabel,
  nextLabel,
  isJa,
}) {
  const [selectedId, setSelectedId] = useState('us')
  const [playingId, setPlayingId] = useState('')
  const [hoveredId, setHoveredId] = useState('')
  const [audioError, setAudioError] = useState('')
  const audioRef = useRef(null)

  useEffect(() => () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.src = ''
      audioRef.current = null
    }
  }, [])

  function stopAudio() {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    setPlayingId('')
  }

  function playAccent(accent, { toggleIfPlaying = true } = {}) {
    triggerIOSHaptic('selection')
    setAudioError('')
    setSelectedId(accent.id)

    if (toggleIfPlaying && playingId === accent.id) {
      stopAudio()
      return
    }
    if (audioRef.current) {
      audioRef.current.pause()
    }
    const base = import.meta.env.BASE_URL || './'
    const audio = new Audio(`${base}audio/orientation/accents/${accent.id}.mp3?v=2`)
    audio.preload = 'auto'
    audioRef.current = audio
    setPlayingId(accent.id)

    audio.addEventListener('ended', () => {
      setPlayingId((current) => (current === accent.id ? '' : current))
    })
    audio.addEventListener('error', () => {
      setPlayingId((current) => (current === accent.id ? '' : current))
      setAudioError(errorText)
    })

    const promise = audio.play()
    if (promise && typeof promise.catch === 'function') {
      promise.catch(() => {
        setPlayingId((current) => (current === accent.id ? '' : current))
        setAudioError(errorText)
      })
    }
  }

  function stepAccent(delta) {
    const idx = WORLD_ACCENTS.findIndex((item) => item.id === selectedId)
    const nextIdx = (idx + delta + WORLD_ACCENTS.length) % WORLD_ACCENTS.length
    playAccent(WORLD_ACCENTS[nextIdx], { toggleIfPlaying: false })
  }

  const selected = ACCENT_BY_ID[selectedId] ?? WORLD_ACCENTS[0]
  const selectedIndex = WORLD_ACCENTS.findIndex((item) => item.id === selected.id)
  const isSelectedPlaying = playingId === selected.id
  const hoverAccent = hoveredId ? ACCENT_BY_ID[hoveredId] : null
  const tip = hoverAccent ? tooltipStyle(hoverAccent.pin) : null

  return (
    <div className="og-map-stage">
      <div className="og-map-quote-wrap">
        <p className="og-accent-quote" lang="en">
          “{sentence}”
        </p>
        <p className="og-accent-hint">{hint}</p>
      </div>

      <div className="og-map-frame">
        <div className="og-map-canvas-wrap">
          <svg
            className="og-world-svg"
            viewBox={`${VIEW_X} ${VIEW_Y} ${VIEW_W} ${VIEW_H}`}
            role="img"
            aria-label={mapAriaLabel}
          >
            <path className="og-map-land" d={mapData.land} fillRule="evenodd" />

            {COUNTRY_ENTRIES.map(([code, country]) => {
              const isCountryActive = selected.country === code
              const defaultId = COUNTRY_DEFAULT_ACCENT[code]
              const target = ACCENT_BY_ID[defaultId]
              return (
                <path
                  key={code}
                  className={`og-map-country${isCountryActive ? ' is-active' : ''}`}
                  d={country.d}
                  fillRule="evenodd"
                  onClick={() => target && playAccent(target)}
                />
              )
            })}

            {WORLD_ACCENTS.map((accent) => {
              const [gx, gy] = accent.geo
              const [px, py] = accent.pin
              const hasLeader = gx !== px || gy !== py
              const isSelected = selectedId === accent.id
              const isPlaying = playingId === accent.id
              const label = isJa ? accent.ja : accent.en
              const region = isJa ? accent.regionJa : accent.regionEn
              return (
                <g
                  key={accent.id}
                  className={
                    'og-map-pin' +
                    (accent.model ? ' is-model' : '') +
                    (isSelected ? ' is-selected' : '') +
                    (isPlaying ? ' is-playing' : '')
                  }
                  role="button"
                  tabIndex={0}
                  aria-pressed={isPlaying}
                  aria-label={`${label}, ${region}`}
                  onClick={() => playAccent(accent)}
                  onMouseEnter={() => setHoveredId(accent.id)}
                  onMouseLeave={() => setHoveredId((curr) => (curr === accent.id ? '' : curr))}
                  onFocus={() => setHoveredId(accent.id)}
                  onBlur={() => setHoveredId((curr) => (curr === accent.id ? '' : curr))}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      playAccent(accent)
                    }
                  }}
                >
                  {hasLeader && (
                    <>
                      <line className="og-map-leader" x1={gx} y1={gy} x2={px} y2={py} />
                      <circle className="og-map-anchor" cx={gx} cy={gy} r="2.6" />
                    </>
                  )}
                  {isPlaying && (
                    <>
                      <circle className="og-map-ripple" cx={px} cy={py} r="10" />
                      <circle className="og-map-ripple is-second" cx={px} cy={py} r="10" />
                    </>
                  )}
                  {(isSelected || accent.model) && !isPlaying && (
                    <circle
                      className={accent.model ? 'og-map-model-ring' : 'og-map-selected-ring'}
                      cx={px}
                      cy={py}
                      r="12.5"
                    />
                  )}
                  <circle className="og-map-hit" cx={px} cy={py} r="18" />
                  <circle
                    className="og-map-dot"
                    cx={px}
                    cy={py}
                    r={isSelected || accent.model ? '7.2' : '5.6'}
                  />
                </g>
              )
            })}
          </svg>

          {hoverAccent && tip && (
            <div
              className={`og-map-callout is-${tip.align} is-${tip.vertical}`}
              style={{ left: tip.left, top: tip.top }}
              aria-hidden="true"
            >
              <span>{isJa ? hoverAccent.ja : hoverAccent.en}</span>
            </div>
          )}
        </div>

        <div className="og-map-bar">
          <button
            type="button"
            className={`og-map-play-btn${isSelectedPlaying ? ' is-playing' : ''}`}
            onClick={() => playAccent(selected)}
            aria-label={isJa ? selected.ja : selected.en}
            aria-pressed={isSelectedPlaying}
          >
            <span className="og-accent-play" aria-hidden="true">
              {isSelectedPlaying ? (
                <span className="og-eq is-on-btn"><i /><i /><i /></span>
              ) : (
                <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor">
                  <path d="M4.2 3.1 12.8 8l-8.6 4.9V3.1Z" />
                </svg>
              )}
            </span>
            <span className="og-map-bar-meta">
              <span className="og-map-bar-title">
                <strong>{isJa ? selected.ja : selected.en}</strong>
                {selected.model && <span className="og-model-badge">{modelTag}</span>}
              </span>
              <small>{isJa ? selected.regionJa : selected.regionEn}</small>
            </span>
          </button>

          <div className="og-map-stepper">
            <span className="og-map-count" aria-hidden="true">
              {selectedIndex + 1} / {WORLD_ACCENTS.length}
            </span>
            <button
              type="button"
              className="og-map-step-btn"
              aria-label={prevLabel}
              onClick={() => stepAccent(-1)}
            >
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 3.5 5.5 8 10 12.5" />
              </svg>
            </button>
            <button
              type="button"
              className="og-map-step-btn"
              aria-label={nextLabel}
              onClick={() => stepAccent(1)}
            >
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 3.5 10.5 8 6 12.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {audioError && <p className="og-accent-error" role="alert">{audioError}</p>}
    </div>
  )
}
