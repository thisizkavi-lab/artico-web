// The profile, scarf and walking poses are shared between the two films.
import { memo } from 'react'

export const ink = '#192f36'
export const skin = '#f5b785'
export const coat = '#305cc1'
export const red = '#e34e2d'
export const paper = '#fcfaf5'
export const turn = 2 * Math.PI

export function LearnerHead({ blink, speaking, tilt = 0, phones = false }) {
  return <g transform={`rotate(${tilt} 0 86)`}>
    <path fill={ink} d="M-26 60Q-46 47-38 22C-26-9 27-3 33 16Q44 29 38 54L29 67Q-10 96-38 70L-47 68Q-37 68-33 57Z"/>
    <path fill={ink} d="M-27 20Q-35 2-54 10C-74 22-65 48-47 48Q-30 47-30 34L-22 32Z"/>
    <path fill="none" stroke={ink} strokeWidth="1.6" d="M-47 11Q-74 3-63 31M-45 41Q-62 56-72 33M-23 12Q7-12 27 10M-41 53Q-45 67-54 66"/>
    <path fill={skin} d="M-8 48Q7 46 19 25L34 31L36 45L45 56Q46 58 37 59Q37 80 26 80L12 78L11 98L-15 94L-8 68Q-23 68-22 54Q-21 46-8 48Z"/>
    <path fill="#cc6946" d="M-7 62Q1 75 15 78L11 87Q-3 80-7 62"/>
    <path fill={ink} d="M-8 53Q-4 56-2 60Q1 54-3 48Q13 45 21 23Q35 41 46 32Q40 30 37 21Q33 7 17 10L-23 28Z"/>
    <path stroke={ink} fill="none" strokeWidth="1.6" strokeLinecap="round" d="M11 21Q7 40-11 44M16 28Q12 43 3 46M28 24Q37 35 48 31M-16 56Q-12 53-11 59"/>
    <path fill="#e97958" d="M8 59Q16 52 23 57Q26 63 14 65L8 64Z"/>
    <path fill={ink} d="M19 41Q25 35 33 41Q27 40 19 43Z"/>
    {blink ? <path d="M24 49q3 4 8 0" fill="none" stroke={ink} strokeWidth="2"/> :
      <ellipse cx="28.8" cy="48.5" rx="1.9" ry="3.1" fill={ink}/>}
    {speaking ? <path fill="#763128" d="M24 65q6 2 13-2q-4 13-13 2"/> :
      <path d="M24 64q5 6 12 1" fill="none" stroke={ink} strokeWidth="1.65" strokeLinecap="round"/>}
    <path fill="none" stroke="#637472" strokeWidth="1.4" d="M-53 34Q-62 21-49 16M-35 37Q-26 12-3 12M-20 30Q-13 19-4 18"/>
    <path fill="none" stroke="#ffba48" strokeWidth="4" d="M-13 62a4 5 0 1 0 2 7"/>
    {phones > 0 && <g opacity={phones} transform={`translate(0 ${-20*(1-phones)})`}>
      <path fill="none" stroke={ink} strokeWidth="9" d="M30 11Q-11-24-15 49"/>
      <path fill="none" stroke="#efb24f" strokeWidth="5" d="M35 13Q-10-22-14 49"/>
      <rect x="-29" y="36" width="28" height="36" rx="13" transform="rotate(-9 -15 54)" fill={ink}/>
      <ellipse fill="#edb54c" cx="-19" cy="54" rx="11" ry="15"/>
      <path fill="none" stroke="#8c552a" strokeWidth="1.5" d="M-23 44Q-31 53-24 63"/>
    </g>}
  </g>
}

export function Scarf({ wind = 0 }) {
  return <g>
    <path fill={red} d={`M-13 87Q-54 ${85-wind} -73 108T-139 ${102+wind}L-128 ${121+wind}L-139 ${133+wind}Q-97 147-66 122T-12 104`}/>
    <path fill="none" stroke="#fcab6f" strokeWidth="3" d={`M-119 ${116+wind}l-3 19m9 -17l-3 17`}/>
    <path fill="#b83424" d="M-11 93Q-63 105-96 159L-61 150Q-50 123-17 108Z"/>
    <path fill={red} d="M-26 78Q-8 85 15 84L22 101L14 113Q-17 108-36 94Z"/>
    <path fill="none" stroke="#a83d28" strokeWidth="1.7" d="M-23 91Q-9 100 14 102M-16 87Q-1 92 8 92"/>
  </g>
}

function Leg({ phase, stride, rest, hipY, near }) {
  // One half of the cycle plants the shoe. The other bends the knee
  // and swings the foot through with the toe trailing.
  const swing = Math.max(0, -Math.sin(phase))
  const lead = Math.cos(phase)
  const cycle = (phase % turn) / Math.PI
  const ground = 47.5 * (1 - 2 * cycle)
  const foot = (cycle < 1 ? ground : 47.5 * lead) * stride + rest * (1 - stride)
  const floor = 353 - swing * 33 * stride
  const knee = foot * .51 + 7 + swing * 33 * stride
  const mid = (floor + hipY) / 2
  const tilt = stride * (swing * 29 - Math.max(0, lead - .79) * 42)
  return <g>
    <g transform={`translate(${foot} ${floor}) rotate(${tilt})`}>
      <path fill={paper} stroke={ink} strokeWidth="1" d="M-10-39L9-38L8-6L-10-5Z"/>
      <path fill={near ? red : '#be482d'} d="M-14-17Q-5-9 8-18C14-11 33-9 33-3L31 0L-17-1Z"/>
      <path fill="none" stroke={ink} strokeWidth="2.3" d="M-17-1L18 0Q34 0 34-3"/>
      <path fill="none" stroke={paper} strokeWidth="1.7" d="M11-14l-4 5m9-3l-4 5"/>
    </g>
    <path fill={near ? '#233c47' : '#152b32'} d={`M-30 ${hipY}Q-38 ${hipY+12} ${knee-24} ${mid+4} L${foot-23} ${floor-30}L${foot+16} ${floor-27}L${knee+21} ${mid-4}Q${knee+23} ${mid-15} 20 ${hipY-5}Z`}/>
    <path fill="none" stroke={near ? '#425962' : '#2f4449'} strokeWidth="1.6" d={`M-22 ${hipY+13}L${knee-17} ${mid}L${foot-16} ${floor-37}m-4 1l31 3`}/>
  </g>
}

function Hand({ spread }) {
  return spread ? <g>
    <path fill={skin} d="M-9 0Q-14-17-23-29Q-22-35-17-31L-9-22L-11-46Q-10-50-7-47L-3-29L-2-53Q2-57 3-51L4-29L8-49Q12-53 13-48L11-26L16-40Q21-41 20-36L16-15L8-3L8 6L-8 6Z"/>
    <path fill="none" stroke="#b05f42" strokeWidth="1.3" d="M-9-22Q2-19 1-10M-3-26L-3-35M4-27L4-36"/>
  </g> : <path fill={skin} d="M-8 0Q-12-17-7-26Q-1-33 11-24L12-15L7-12L8 3Z"/>
}

// Hand follows a circular arc around the elbow when waving or explaining.
function FarArm({ lift, wave, swing }) {
  return <g transform={`translate(10 119) rotate(${-16 + 21*swing - lift*35})`}>
    <path fill="#214798" d="M-14-8Q12-21 17-7L23 68L-14 72Z"/>
    <g transform={`translate(5 65) rotate(${-7-104*lift+wave})`}>
      <g transform="translate(0 63) rotate(180) scale(.72)">
        <Hand spread={lift > .3}/>
      </g>
      <path fill="#264fa7" d="M-19-5Q-15-21 10-17Q22-15 16 14L13 61L-15 61Z"/>
      <path fill="none" stroke="#6383c7" strokeWidth="1.8" d="M-13 54l24 1M9 0L7 41"/>
    </g>
  </g>
}

const Bag = memo(function Bag() {
  return <g>
    <path stroke="#283638" fill="none" strokeWidth="10" d="M-29 114Q-86 112-75 150"/>
    <path fill="#c27b30" d="M-37 122Q-87 116-94 154L-100 211Q-77 227-34 214L-13 155Z"/>
    <path fill="#efb446" d="M-52 124Q-84 119-88 156L-96 208Q-75 216-49 216L-31 155Q-28 127-52 124"/>
    <path fill="none" stroke="#6c512d" strokeWidth="1.8" d="M-45 126Q-71 121-77 151L-84 207M-92 155L-53 161L-57 187L-95 183M-72 162L-72 177"/>
    <path fill="#a45829" d="M-74 156L-64 156L-67 175L-77 174Z"/>
    <path fill={paper} d="M-61 136l16 3-2 9-17-3Z"/>
    <path stroke="#432f26" strokeWidth="10" fill="none" d="M-61 131Q-25 83-2 116Q10 136-16 189"/>
    <path stroke="#eeae42" strokeWidth="5" fill="none" d="M-59 130Q-26 86-3 116L1 130"/>
  </g>
})

export function Traveller({ phase, stride, lift, time, speaking, tilt }) {
  const bob = -stride * 6 * Math.sin(phase)**2 + 1.4*Math.sin(time * 3)
  const hipY = 187 + bob
  return <g>
    <ellipse fill="#233644" opacity=".16" cy="355" rx="109" ry="6"/>
    <Leg phase={phase+Math.PI} stride={stride} rest={28} hipY={hipY}/>
    <Leg phase={phase} stride={stride} rest={-33} hipY={hipY} near/>
    <g transform={`translate(0 ${bob}) rotate(${stride*2} 0 195)`}>
      <FarArm lift={lift} wave={lift*6*Math.sin(7*time)} swing={-stride*Math.cos(phase)}/>
      <path fill={paper} d="M-20 90L18 101Q38 127 33 185L-28 191Z"/>
      <path stroke={ink} strokeWidth="4" fill="none" d="M9 129l22-1M7 144l26-1M5 159l30-2M2 174l31-2"/>
      <path fill={coat} d="M-26 88Q-53 99-54 136L-61 209Q-33 218 19 212Q24 144 12 99ZM16 99L37 184L37 212L52 205Q37 106 16 99"/>
      <path fill="#244da2" d="M-38 135L-54 204L-22 206L0 168Z"/>
      <path stroke="#193f8e" strokeWidth="2" fill="none" d="M-4 107L8 138L0 141L10 151L15 209M-37 201l40 3"/>
      <path stroke="#90aed8" strokeWidth="2" fill="none" d="M-8 104L3 134L-5 139M2 157L7 184"/>
      <LearnerHead tilt={tilt+stride*Math.cos(phase)*1.7} blink={time%3.7 > 3.52} speaking={speaking}/>
      <Scarf wind={(3+stride*6)*Math.sin(time*5)}/>
      <g transform={`rotate(${stride*3*Math.cos(phase)} -43 118)`}><Bag/></g>
      <path fill={skin} d="M-5 150L-1 130Q-4 115 5 115L6 120Q18 116 19 127L15 140L12 146Z"/>
      <path stroke="#ac5836" strokeWidth="1.4" fill="none" d="M7 126l11-1M7 131l10-1M8 136l8-1"/>
      <path fill={coat} d="M-43 113Q-22 96-15 133L-19 155L-2 135L19 146Q-8 202-31 195Q-50 192-51 174Z"/>
      <path fill="none" stroke="#122f68" strokeWidth="1.9" d="M-15 125Q-11 137-18 155L-2 135L19 146Q-3 193-27 195Q-47 196-50 175"/>
      <path fill="none" stroke="#88a4d8" strokeWidth="2.3" d="M-43 129l-4 38m38-22l20 11M-29 180l12-19"/>
    </g>
  </g>
}
