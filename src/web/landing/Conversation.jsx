import { ink, LearnerHead, paper, red, coat, skin, turn } from './People'

// Profile of the friend in the street, facing left. The same face appears
// across the table when the learner tries her first conversation.
export function Friend({ time, talking, greet = 0 }) {
  return <g>
    <path fill="#e59e38" d="M-36 195Q-39 117-22 96L21 81Q54 87 59 126L70 205L-33 209Z"/>
    <path fill="#f7d49a" d="M-26 94L11 103L-33 166Z"/>
    <path fill="#427963" d="M-17 91L-23 129L-10 119L9 140L38 85L18 79Z"/>
    <path d="M8 141L3 206M17 156l25-5 4 23-23 4Z" stroke="#885225" strokeWidth="1.8" fill="none"/>
    <g transform={`rotate(${(talking ? 3 : 1.8)*Math.sin(time*4)} 0 90)`}>
      <path fill="#b26642" d="M-40 29L-39 52L-48 63L-39 65Q-41 87-19 82L-17 95L1 110L24 86L18 54Q29 39 9 34Z"/>
      <path fill="#894735" d="M-19 82L-2 74L-17 93Z"/>
      <path fill={ink} d="M-39 45Q-60 33-47 22Q-56 2-34 4Q-31-13-14-5Q-4-17 14-6Q26-11 31 1Q58 1 48 24Q63 35 47 49Q49 67 32 65Q27 75 18 78L8 61Q24 40 6 42L-6 54L-11 33Q-19 42-28 32Q-43 40-39 45"/>
      <path fill="none" stroke="#576a63" strokeWidth="1.8" d="M-44 22q-6-15 11-13m5 6q8-13 19-10M28 23q11 0 7 14"/>
      <path fill="none" stroke={ink} strokeWidth="2.1" d="M-32 48l10-2m-8 24q8 3 12-3m-2-14L7 44M-8 47q-38-5-29 14q5 12 21 5Q-10 63-8 47M-38 49l-8-1"/>
      {time%3.6 < 3.4 && <ellipse cx="-28" cy="55" rx="1.8" ry="2.8" fill={ink}/>}
      {talking && <path fill="#612d26" d="M-32 70l14-3q-7 14-14 3"/>}
      <path d="M-10 66l11-2" stroke="#d98457" strokeWidth="5"/>
    </g>
    <g transform={`rotate(${greet*25} -20 118)`}>
      <path fill="#cb7d22" d="M-16 106Q-9 132-39 187L-72 168Q-40 101-16 106Z"/>
      <g transform={`translate(-54 172) rotate(${greet*60+5*Math.cos(time*6)})`}>
        <path fill="#b26642" d="M-35-13L-61-18L-74-33Q-80-35-73-18L-97-29Q-102-26-90-19L-107-23Q-111-19-92-14L-107-15Q-109-11-90-9L-102-8Q-104-5-92-3L-69 3L-42 5Z"/>
        <path fill="#d28a30" d="M11-17Q26 1 5 19L-54 10L-52-22Z"/>
        <path stroke="#915921" strokeWidth="2" d="M-43-21L-45 9"/>
      </g>
    </g>
    <path fill="#f1b953" d="M33 114Q61 101 62 142L52 201L18 199L12 144Q13 120 33 114"/>
    <path fill="none" stroke="#ad662e" strokeWidth="2" d="M24 127Q13 149 19 182L52 185M22 177L49 179"/>
  </g>
}

export function SeatedLearner({ time, listen, talking, writing, angle, conversation = 0 }) {
  const pulse = Math.sin(turn*time*1.7)
  return <g>
    <path fill={coat} d="M-67 198Q-57 96-24 90L13 92Q37 100 50 196Z"/>
    <path fill={paper} d="M2 96L21 105L34 192H10Z"/>
    <path stroke={ink} strokeWidth="3" d="M7 129h17M8 141h18M9 153h19M10 165h20"/>
    <LearnerHead blink={time%3.5>3.29} tilt={angle} phones={listen} speaking={talking}/>
    <path fill={red} d="M-25 74Q5 90 17 83L22 99L10 111L-32 96Z"/>
    <path fill="#b83823" d="M-30 95L-49 148L-15 104L-3 137L6 105Z"/>
    <g transform={`translate(${28*conversation} 0) scale(${1-.53*conversation} 1) rotate(${talking ? -9 + pulse*3 : 0} 35 177)`}>
      <path fill="#244799" d="M26 113Q36 109 50 141L58 163L95 155L104 177L39 188Z"/>
      <path fill={skin} d="M93 155Q102 148 117 152L135 163Q139 168 128 165Q130 171 115 168L99 173Z"/>
    </g>
    <g transform={`translate(${writing ? pulse*4 : 0} 0)`}>
      {writing && <path d="M39 147L76 199" stroke="#263835" strokeWidth="4" strokeLinecap="round"/>}
      <path fill={skin} d={talking && !listen ?
        'M33 175L58 166L72 152Q76 151 70 162L91 152Q95 155 82 162L95 160Q97 163 86 167L93 167Q92 171 81 173L62 182L38 189Z' :
        'M24 177L57 167Q66 162 75 177L70 186L40 192Z'}/>
      <path fill={coat} d="M-48 113Q-20 104-19 138L-22 169L41 167L45 195Q-28 210-52 190Q-66 173-48 113"/>
      <path stroke="#183c80" strokeWidth="1.8" fill="none" d="M-18 135L-22 169L41 167L45 195Q-26 207-46 194M32 171L35 195"/>
      <path stroke="#88a2d9" strokeWidth="2" fill="none" d="M-49 138L-51 169M-39 176L-21 175"/>
    </g>
  </g>
}

function Mug({ x, y, color }) {
  return <g transform={`translate(${x} ${y})`}>
    <path fill="none" stroke={color} strokeWidth="4" d="M-8-19Q-30-25-19-8L-8-6"/>
    <path fill={color} d="M-14-22L14-23L11-1Q0 4-11-1Z"/>
    <path fill="#654029" d="M-12-21Q0-24 12-22Q1-18-12-21"/>
  </g>
}

export function Accent({ x, y, strength = 1, facing = 1 }) {
  return <path d="M2 2l13-12M8 13l18-2M5 24l12 6" transform={`translate(${x} ${y}) scale(${strength*facing} ${strength})`}
    fill="none" stroke={red} strokeWidth="3.3" strokeLinecap="round"/>
}

export function Social({ time }) {
  const herTurn = time % 5 < 2.55
  const mouth = Math.cos(time*17) > -.2
  return <svg viewBox="0 0 360 205" aria-hidden="true">
    <path d="M35 171Q28 50 182 39Q309 29 322 171Z" fill="#dce6e2"/>
    <path d="M184 39L185 134M128 76L239 76" stroke={paper} strokeWidth="5"/>
    <path fill="#c08b5b" d="M52 155Q29 156 44 187L63 185M301 158Q332 149 313 188H297"/>
    <g transform="translate(273 40) scale(.75)">
      <Friend time={time} talking={!herTurn && mouth} greet={herTurn ? 0 : .1}/>
    </g>
    <g transform="translate(93 38) scale(.78)">
      <SeatedLearner time={time} conversation={1} angle={herTurn ? -3 : 6*Math.sin(time*4)} talking={herTurn && mouth}/>
    </g>
    <path fill="#b17542" d="M35 187Q148 181 329 185L317 191L50 192Z"/>
    <Mug x={154} y={182} color={red}/><Mug x={216} y={182} color="#427267"/>
    <Accent x={herTurn ? 137 : 229} y={81} facing={herTurn ? 1 : -1} strength={.7 + .12*Math.sin(time*15)}/>
  </svg>
}
