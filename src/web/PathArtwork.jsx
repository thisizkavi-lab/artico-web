import { useId } from 'react'
import MotionSvg from './MotionSvg'
import './path-artwork.css'

const ink = '#29374a'
const cream = '#fffaf0'
const coral = '#f58970'
const honey = '#f7ca68'
const blue = '#95b7f4'

function Orientation() {
  const route = 'M24 63q15 2 24-6c19-18 5-36-15-15'
  return (
    <>
      <g transform="rotate(-7 52 49)">
        <path fill="#e2f4dc" d="M13 26q0-2 2-3l22-7q2-1 4 0l25 9 22-7q3-1 3 2v50l-25 8-27-9-23 7q-3 1-3-2Z"/>
        <path fill="#c1e4ce" stroke="none" d="M39 16l27 10v51l-27-9Z"/>
        <g fill="none" stroke={cream} strokeWidth="4">
          <path d="M16 33l23 13 27-10 22-8M24 25l2 20 12 16 25 9M49 24l4 18 12 16 19 10"/>
        </g>
        <path fill="#a6d7e9" stroke="none" d="M14 49q14-5 25 2 18 13 27-1l24-10v9L68 58q-13 13-29 0-13-7-25-2Z"/>
        <path stroke="#719595" fill="none" strokeWidth="1.3" d="M39 16v53m27-44v53"/>
        <path strokeWidth="1.7" fill="none" strokeDasharray="3 4" d={route}/>
        <path className="pa-traveller" strokeWidth="5" stroke={ink} opacity="0" pathLength="1" strokeDasharray=".007 1.01" d={route}/>
        <circle cx="24" cy="63" r="3.1" strokeWidth="1.6" fill={cream}/>
        <g className="pa-pin">
          <path fill={coral} d="M32 44S21.5 33 21.5 26a10.5 10.5 0 1 1 21 0C42.5 33 32 44 32 44Z"/>
          <circle cx="32" cy="26" r="3.7" strokeWidth="1.4" fill={cream}/>
        </g>
      </g>
      <g transform="translate(86 59) rotate(14)">
        <circle cy="-28" r="5.2" fill="none" strokeWidth="2.6"/>
        <rect x="-4" y="-26" width="8" height="5" rx="1.5" fill={honey}/>
        <circle cy="2" r="23.5" fill="#d59649"/>
        <circle r="23.5" fill={honey}/>
        <circle r="19" fill={cream} strokeWidth="1.6"/>
        <path strokeWidth="1.6" d="M0-16v3m0 26v3M-16 0h3m26 0h3"/>
        <g transform="rotate(26)" strokeWidth="1.7">
          <g className="pa-needle">
            <path d="M0-16 5 0 0 16-5 0Z" fill="#b2d6ed"/>
            <path d="M0-16 5 0H-5Z" fill="#ed725e"/>
          </g>
          <circle r="2.7" fill={cream}/>
        </g>
      </g>
      <path className="pa-spark" d="M55 15l-2-5m8 7 4-6" stroke="#ce784e" strokeWidth="2.5"/>
    </>
  )
}

function Block({ name, face, top, side, transform, letter }) {
  return (
    <g transform={transform}>
      <g className={'pa-block pa-' + name}>
        <path fill={side} d="M1 9V7Q1 6 3 5l7-4q1-1 4-1h30q3 0 3 3v31q0 2-2 3l-7 5-3 1H5Z"/>
        <path fill={top} strokeWidth="1.6" d="M2 6l8-5q1-1 4-1h30l2 1-9 6Z"/>
        <rect x="1" y="6" width="37" height="37" rx="3.7" fill={face}/>
        <rect x="4.5" y="9.5" width="30" height="30" rx="2.6" stroke={cream} strokeOpacity=".65" strokeWidth="1.5" fill="none"/>
        <path fill={cream} strokeWidth="1.7" fillRule="evenodd" d={letter}/>
      </g>
    </g>
  )
}

function Foundation() {
  return (
    <>
      <Block name="a" face={coral} top="#ffc2a8" side="#cb705f" transform="translate(38 5) rotate(-3 20 43)"
        letter="M8.5 35 16 14h7l7.5 21h-6l-1.3-4.3h-7.5L14.4 35Zm8.6-9h4.6l-2.3-7Z"/>
      <Block name="b" face={honey} top="#ffe7a2" side="#dfa653" transform="translate(13 43) rotate(-5 20 24)"
        letter="M11 14h9q9 0 9 5.6 0 3.4-3.4 4.6 4.5 1 4.5 5.1 0 6-9.5 6H11Zm6 4.2v4.2h3q3 0 3-2.1t-3-2.1Zm0 8.3v4.5h3.5q3.4 0 3.4-2.3t-3.4-2.2Z"/>
      <Block name="c" face={blue} top="#c8defb" side="#7093d4" transform="translate(63 43) rotate(5 20 24)"
        letter="M29 17q-3-3.5-8.2-3.5-11 0-11 11.1 0 11 10.8 11 5.8 0 9-4.4l-4.2-3.5q-2 2.6-4.4 2.6-5 0-5-5.7 0-5.8 5-5.8 2.5 0 4.2 2.2Z"/>
      <path className="pa-spark pa-b" stroke="#ce784e" strokeWidth="2.6" d="M24 31l-6-2m10-4-4-6"/>
      <path className="pa-spark pa-c" stroke="#ce784e" strokeWidth="2.6" d="M93 20l3-6m2 12 7-2"/>
    </>
  )
}

function Social() {
  return (
    <>
      <g className="pa-say">
        <g transform="rotate(-6 42 37)">
          <path fill={blue} d="M42 10C22 10 9 21 9 36c0 10 6 17 15 22l-4 13q10-3 17-10l6 .3c19 0 32-10 32-25C75 21 62 10 42 10Z"/>
          <path fill="none" stroke="#dae7ff" strokeWidth="3" d="M17 29q4-10 21-13"/>
          <g className="pa-blink" fill={ink} stroke="none">
            <ellipse cx="34" cy="34" rx="2.3" ry="3.4"/>
            <ellipse cx="55" cy="34" rx="2.3" ry="3.4"/>
          </g>
          <path fill="none" strokeWidth="2.4" d="M39 39q5 7.8 10 0"/>
          <path className="pa-mouth" stroke="none" fill={ink} opacity="0" d="M39 39q5 6 10 0c-.4 10-9.6 10-10 0Z"/>
          <path d="M26 40h4m29 0h4" stroke="#ffb0a1" strokeWidth="3.8"/>
        </g>
      </g>
      <g className="pa-reply">
        <g transform="rotate(5 84 56)">
          <path fill={honey} d="M84 34c-18 0-31 10-31 23s12 23 31 23q4 0 8-1 7 6 17 8l-4.5-13C112 70 116 64 116 56c0-13-14-22-32-22Z"/>
          <path fill="none" stroke="#fff3c9" strokeWidth="3" d="M62 49q5-8 18-9"/>
          <path fill="none" strokeWidth="2.4" d="M68.5 56q3.5-6.6 7 0m12 0q3.5-6.6 7 0M77 61q4.5 7.5 9 0"/>
          <path className="pa-mouth" stroke="none" fill={ink} opacity="0" d="M77 61q4.5 6 9 0c-.2 9-8.8 9-9 0Z"/>
          <path d="M65 62h4m25 0h4" stroke="#f29374" strokeWidth="3.8"/>
        </g>
      </g>
      <path className="pa-spark" stroke="#ce784e" strokeWidth="2.6" d="M82 21l2-8m5 11 6-6m-1 12 8-1"/>
    </>
  )
}

function Application() {
  const ocean = useId()
  return (
    <>
      <g transform="translate(54 39)">
        <path fill="#e9a762" d="M-4 32h8l1 11H-5Z"/>
        <path fill={honey} d="M-17 48q1-6 17-6t17 6q1 3-17 3t-17-3Z"/>
        <g transform="rotate(23)">
          <path d="M0-31a31 31 0 1 0 15 58l2.5 4.5A36 36 0 1 1 0-36Z" fill={honey}/>
          <path d="M0-36v72"/>
          <circle r="28" fill="#99c9f3"/>
          <g fill="none" stroke="#6b9ecb" strokeWidth="1.15">
            <ellipse rx="16" ry="28"/>
            <path d="M0-28v56M-28 0h56M-24-14q24 5 48 0M-24 14q24-5 48 0"/>
          </g>
          <defs>
            <clipPath id={ocean}><circle r="28"/></clipPath>
          </defs>
          <g clipPath={`url(#${ocean})`}>
            <g className="pa-world" fill="#9ad4a1" strokeWidth="1.6">
              {[0, 58].map(x => (
                <g key={x} transform={`translate(${x} 0)`}>
                  <path d="M-27-8a28 28 0 0 1 41-16l-5 2-3 5-5-1 4 6-4 6-5 2 2 6-5 1-3-5-5-1-2 8-5-5 1-6Z"/>
                  <path d="M4 16l5-3 3 1 2-5 5 4 1 5-5 4-5-3-6 3Z"/>
                  <path d="M-27 7l6 1 5 4-1 4 3 2-4 3q-7-5-9-14Z"/>
                  <path d="M8-8l3-4 1-5m-17 23 5 2m5 0 1-2"/>
                </g>
              ))}
            </g>
          </g>
          <circle r="28" fill="none"/>
          <path d="M-21-8q-4 8 0 16" stroke="#fffcf1" strokeWidth="2.4" strokeOpacity=".74" fill="none"/>
        </g>
      </g>
      <path className="pa-trail" d="M82 72c18 2 25-15 14-16s-10 15 1 9q9-5 4-26" strokeWidth="1.7" strokeDasharray="3 4" fill="none"/>
      <g className="pa-plane" strokeWidth="1.8">
        <path fill={cream} d="M81 22 116 9l-9 32-10-10-6 4-1-9Z"/>
        <path fill="#acc3e5" d="M90 26l26-17-20 20-5 6Z"/>
        <path d="M96 29l4 4"/>
      </g>
    </>
  )
}

const artwork = { orientation: Orientation, foundation: Foundation, social: Social, application: Application }

export default function PathArtwork({ name, animated = false, ...props }) {
  const Svg = animated ? MotionSvg : 'svg'
  const Picture = artwork[name]
  if (!Picture) return null
  return (
    <Svg data-path={name} xmlns="http://www.w3.org/2000/svg" {...props} viewBox="0 0 124 96" aria-hidden="true" focusable="false"
      fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="61" cy="86" rx="45" ry="4" fill="#384967" opacity=".1" stroke="none"/>
      <Picture />
    </Svg>
  )
}
