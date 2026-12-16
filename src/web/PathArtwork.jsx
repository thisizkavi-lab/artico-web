import { useId } from 'react'
import MotionSvg from './MotionSvg'
import { ink, skin, paper, coat, red } from './landing/People'
import './path-artwork.css'

const gold = '#ffb929'
const green = '#348263'
const cream = '#fff4d6'

function Orientation() {
  const route = 'M28 79C54 80 75 66 68 47S51 43 42 45'
  return (
    <>
      <path fill={ink} stroke="none" d="M12 106q51-5 122-3l-6 3-60 2-12-1-32 1Z" />
      <g transform="rotate(-6 62 63)">
        {/* A folded walking map. The river changes direction at the creases. */}
        <path fill={ink} d="M12 33l34-10 32 12 34-10-4 68-33 12-33-13-33 10Z" />
        <path fill={cream} d="M12 31l34-12 32 12 34-10-5 68-32 12-33-13-33 10Z" />
        <path stroke="none" fill="#f1cf8a" d="M46 20l32 12-3 68-33-13Z" />
        <path stroke="none" fill={green} d="M13 32l22-8-7 21-15 6Zm-2 43 15-5 6 3-4 16-18 7Zm63-18 10-17 13-5 11-11-1 35-23 10Z" />
        <path stroke="none" fill="#64b3df" d="M12 53q14-6 22 4l10 7q11 12 21 11l11-2 16-9-6 12-12 7q-16 4-31-11-20-20-31-9Z" />
        <path stroke={coat} strokeWidth="1.35" d="M12 54q13-6 23 4l9 7q14 14 29 10" />
        <path strokeWidth="1.4" d="M46 20l-4 68m36-56-3 67" />
        <path className="pa-detail" strokeWidth="1.5" d="M84 48l4-10 4 8m-4-6v13m7-13 4-9 4 7m-4-6v11M15 89l4-7" />
        <path strokeWidth="2.6" strokeDasharray="3.4 6" d={route}/>
        <path className="pa-traveller" strokeWidth="6" opacity="0" pathLength="1" strokeDasharray=".007 1.01" d={route}/>
        <circle cx="28" cy="79" r="4" fill={paper}/>
        <ellipse cx="41" cy="49" rx="9" ry="2.6" stroke="none" fill={ink} opacity=".27"/>
        <g className="pa-pin">
          <path fill={red} d="M41 49C36 43 25 33 25 23 25 3 56 2 56 23c0 10-10 21-15 26Z"/>
          <circle cx="40.5" cy="23" r="5.6" fill={paper} strokeWidth="2"/>
        </g>
      </g>
      {/* A brass pocket compass with a two-tone needle. */}
      <g transform="translate(111 75) rotate(14)">
        <circle cy="-38" r="7.4" strokeWidth="3.5"/>
        <path fill={gold} d="M-6-36H6v10H-6Z"/>
        <circle cy="3" r="31.5" fill={ink}/>
        <circle r="31.5" fill={gold}/>
        <path className="pa-detail" strokeWidth="2" stroke={paper} d="M-26-12q6-13 21-16"/>
        <circle r="24.7" fill={paper} strokeWidth="2.2"/>
        <path d="M0-21v4m0 34v4M-21 0h4m34 0h4"/>
        <path className="pa-detail" strokeWidth="1.6" d="M-15-15l2 2m26 26 2 2M-15 15l2-2m26-26 2-2"/>
        <g transform="rotate(23)">
          <g className="pa-needle">
            <path d="M0-21 6 0 0 21-6 0Z" fill={ink}/>
            <path d="M0-21 6 0H-6Z" fill={red} strokeWidth="1.7"/>
            <circle r="3" fill={cream} strokeWidth="1.6"/>
          </g>
        </g>
      </g>
    </>
  )
}

// Letterpress faces, with the side of each block cut in a darker ink.
function Block({ name, face, side, letter, transform, children }) {
  return (
    <g transform={transform}>
      <g className={'pa-block pa-' + name}>
        <path fill={side} d="M4 8 15 1h43q3 0 3 3l-1 42-12 9H5Z"/>
        <path fill={cream} d="M2 9 15 1l44 .5L48 10Z" strokeWidth="2"/>
        <path className="pa-detail" strokeWidth="1.5" d="M54 12l6-5m-6 11 6-5m-6 11 6-5m-6 11 6-5m-6 11 6-5m-6 11 6-5m-6 11 5-5"/>
        <path fill={face} d="M2 10q0-2 3-2l42 .5q2 0 2 3L48 53q0 3-3 3l-41-.4q-3 0-3-3Z"/>
        <path
          transform={name === 'a' ? 'translate(1 0) scale(.96 .91)' : undefined}
          fill={name === 'b' ? ink : cream} stroke="none" fillRule="evenodd" d={letter}/>
        {children}
      </g>
    </g>
  )
}

// The sparrow that sings during the alphabet sequence on the landing page.
function Sparrow() {
  return (
    <g transform="translate(39 -15) rotate(-4) scale(.94)" strokeWidth="2">
      <path d="M-6 10v9l-5 1m14-10v9l-4 1"/>
      <g className="pa-bird">
        <path fill={coat} d="M4 3q8 2 19-4l-6 6 8-1q-7 6-18 7"/>
        <path fill={gold} d="M-17-3Q-20-14-10-14C0-15-4-3 15 6Q9 16-4 13q-12-2-13-16Z"/>
        <path fill={ink} d="M-17-3q-3-11 7-11 7 0 9 10l-7 2-5 4-4-6-7-1Z"/>
        <path fill={paper} stroke="none" d="M-16-5q4-7 10-1l-7 5Z"/>
        <circle cx="-12" cy="-5.4" r="1.4" fill={ink} stroke="none"/>
        <path fill={coat} d="M-5 1q7-4 18 6Q-4 11-5 1Z"/>
      </g>
    </g>
  )
}

function Foundation() {
  return (
    <>
      <path fill={ink} stroke="none" d="M12 106q41-4 71-2l54-2 5 3-29 2-7 3-80-1-16-2Z"/>
      <Block name="a" face={red} side="#b43825" transform="translate(36 4) rotate(-5 24 55)"
        letter="M6 48v-3l4-1 11-30 8-1 12 31 4 1v3H26v-3l4-1-2-6H16l-2 6 5 1v3Zm12-15h9l-4.5-13Z"/>
      <Block name="b" face={gold} side="#d37824" transform="translate(16 50) rotate(-4 24 30)"
        letter="M8 15h18q14 0 14 8 0 6-9 8 11 1 11 8 0 10-17 10H8v-3l4-1V19l-4-1Zm14 4v11h2q6 0 6-6 0-5-6-5Zm0 14v12h3q6 0 6-6t-7-6Z"/>
      <Block name="c" face={coat} side="#244181" transform="translate(78 50) rotate(5 24 30)"
        letter="M40 17v11h-4c-2-5-4-10-9-10-10 0-10 27 0 27 5 0 8-4 10-10h4l-1 11q-6 4-15 4C1 50 2 14 26 14q8 0 14 3Z">
        <Sparrow />
      </Block>
    </>
  )
}

// The scarf and round glasses identify the two speakers even in the Learn tabs.
function Social() {
  return (
    <>
      <g strokeWidth="2.2">
        <path fill={ink} d="M19 68C8 53 15 35 34 34 53 33 59 45 57 61Q57 82 40 86L11 78Q21 80 19 68Z"/>
        <path fill={ink} d="M24 48C5 62-1 35 12 33Q24 30 26 41Z"/>
        <path fill={skin} d="M46 46l10 6 2 9 7 8-6 2q-1 14-14 10l-1 10-17-9 2-11c-10-3-9-17 1-12q11-2 16-13Z"/>
        <path fill={ink} d="M28 57q11-2 16-14 4 11 18 10-2-1-6-7-18-16-28 11Z"/>
        <path className="pa-detail" stroke="#879496" strokeWidth="1.6" d="M20 51q2-10 13-12m-4 13 7-6M11 39l4-2"/>
        <path fill={coat} d="M9 104Q10 81 30 79q19 0 28 28-29 8-49-3Z"/>
        <path stroke="#88a9ea" className="pa-detail" d="M16 100q1-8 8-11"/>
        <path fill={red} d="M25 75q13 8 24 6l2 10-13-1-7 15-6-5 5-12-8-4Z"/>
        <path strokeWidth="2.6" d="M45 55q4-3 8-1m-4 19q4 4 9 1"/>
        <path className="pa-mouth" fill={ink} opacity="0" stroke="none" d="M48 73q5 3 10 1-5 9-10-1Z"/>
        <ellipse className="pa-blink" cx="51" cy="61" rx="2.4" ry="3.3" fill={ink} stroke="none"/>
        <path d="M39 68l5 1" stroke="#ea7555" strokeWidth="5"/>
        <circle cx="29" cy="70" r="3.4" fill={gold} strokeWidth="1.5"/>
      </g>
      <g strokeWidth="2.2" transform="translate(0 8) scale(1 .93)">
        <path fill={gold} d="M95 90q20-19 34-13 12 6 17 27-23 9-58 3Z"/>
        <path fill={green} d="M104 84l20-10 6 6-16 18-6-7-9 5Z"/>
        <path fill="#be7048" d="M96 48l-1 14-6 7 5 2q2 11 14 10l3 9 16-12-2-10 10-12-10-9Z"/>
        <path fill={ink} d="M93 54q-10-3-5-11-4-9 7-9 3-9 11-5 8-7 16 0 11-4 15 5 12 0 10 12 7 5 1 15 1 10-9 10-4 7-13 4l-5-11q9-10 2-11-4-1-7 6l-3-14q-7 6-12 2l-8 7Z"/>
        <path className="pa-detail" stroke="#879496" strokeWidth="1.6" d="M96 40q2-7 8-5m5 2q4-6 10-2m21 8 3 5"/>
        <path d="M92 60l3 1m12-1 15-5M107 61Q87 57 93 68q4 6 11 2 4-4 3-9ZM98 75q5 2 9-2"/>
        <path className="pa-mouth pa-response" fill={ink} opacity="0" stroke="none" d="M98 75q6 0 10-3-4 10-10 3Z"/>
        <ellipse className="pa-blink pa-response" cx="99" cy="65" rx="2" ry="2.6" fill={ink} stroke="none"/>
        <path className="pa-detail" stroke="#f39d6c" strokeWidth="3.6" d="M112 70l4-1"/>
        <path d="M108 92l-3 16m26-14-4 12"/>
      </g>
      <g className="pa-say">
        <path fill={paper} d="M51 28C25 25 26 4 52 4c26-1 32 21 9 24l-9 6Z"/>
        <path strokeWidth="4.7" strokeDasharray=".1 9.5" d="M43 16.5h21"/>
      </g>
      <g className="pa-reply">
        <path fill={red} d="M90 28C72 26 76 6 96 6c21 0 23 17 5 21l-5 6Z"/>
        <path stroke={paper} strokeWidth="2.8" d="M88 17v1m5-4v7m5-10v12m5-8v4"/>
      </g>
    </>
  )
}

function Application() {
  const ocean = useId()
  return (
    <>
      <path fill={ink} stroke="none" d="M16 109q35-4 57-1l50 1-14 2-48 2-42-2Z"/>
      <g transform="translate(62 50)">
        <path fill={gold} d="M-5 36h10l3 17H-8Z"/>
        <path fill={gold} d="M-23 59q1-8 22-8 24-1 25 8-18 4-47 0Z"/>
        <g transform="rotate(23)">
          <path d="M0-40A40 40 0 1 0 16 36.66l2.4 5.5A46 46 0 1 1 0-46Z" fill={gold}/>
          <path strokeWidth="4" d="M0-44v85"/>
          <circle r="36" fill={coat}/>
          <defs><clipPath id={ocean}><circle r="36"/></clipPath></defs>
          <g clipPath={`url(#${ocean})`}>
            <g className="pa-world" fill="#6cc58a" strokeWidth="1.7">
              {[0, 74].map(x => (
                <g key={x} transform={`translate(${x} 0)`}>
                  <path d="M-35-13l2-14 10 2 9-9 22-3 8 6 2 6-10 1-2 5-4 1 1 5-8 4-1 8-5-4-1-6-7 1-2 7-4-1-3-8Z"/>
                  <path d="M-32 1l8-4 9 3 9-2 7 8-2 7-6 2-2 8-8 10-4-5 1-11-7-2Z"/>
                  <path d="M15 4l8-3 7 5 1 5-7 7-5-1-5-5Z"/>
                  <path className="pa-detail" d="M7-6l3-1 3-6m-2 28 3 4"/>
                </g>
              ))}
            </g>
            <g className="pa-detail" opacity=".53" stroke={paper} strokeWidth="1.25">
              <ellipse rx="18" ry="36"/>
              <path d="M0-36v72M-36 0h72M-33-18q33 9 66 0M-33 18q33-9 66 0"/>
            </g>
            <path fill="#102338" opacity=".24" stroke="none" d="M-36-10q6 46 66 27l-10 22h-56Z"/>
          </g>
          <circle r="36"/>
        </g>
      </g>
      <path className="pa-trail" d="M96 97c26-2 36-23 21-26s-14 19 2 10q19-10 10-29" strokeWidth="2.6" strokeDasharray="4 6"/>
      <g className="pa-plane" strokeWidth="2.6">
        <path fill={paper} d="M94 24 148 6l-15 46-15-14-9 7-1-15Z"/>
        <path fill={red} d="M108 30l40-24-30 32-9 7Z"/>
        <path d="M118 38l-4-4 34-28" strokeWidth="1.7"/>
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
    <Svg data-path={name} xmlns="http://www.w3.org/2000/svg" {...props} viewBox="0 0 155 120" aria-hidden="true" focusable="false"
      fill="none" stroke={ink} strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round">
      <Picture />
    </Svg>
  )
}
