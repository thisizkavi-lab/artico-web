import MotionSvg from './MotionSvg'
import './exam-artwork.css'

// Shared ink and paper treatment for the two English Tests introductions.
const ink = '#29374a'
const paper = '#fffdf4'

function VoiceWave() {
  return (
    <g className="exam-wave" strokeWidth="2.7">
      <path d="M-17-0.5v1M4-6v12" />
      <path d="M-10-4.5v9M11-8v16" />
      <path d="M-3-10v20M18-2.5v5" />
    </g>
  )
}

function Notebook() {
  return (
    <g className="exam-notebook">
      <ellipse cx="159" cy="134" rx="132" ry="9" fill={ink} fillOpacity=".11" stroke="none" />
      {/* Bookcloth, layered leaves and a tucked ribbon */}
      <path fill="#7498d8" d="M54 61Q55 58 60 58L151 73 239 58Q244 57 246 61L275 126Q277 131 272 131L162 142Q151 148 139 142L31 131Q26 130 28 125Z" />
      <path fill="#ebe6d7" d="M58 59L151 72 242 59 268 124V128Q208 123 159 139Q152 142 143 139Q94 124 36 127V122Z" />
      <path fill="none" stroke="#9d968a" strokeWidth="1.4" d="M43 124Q83 121 118 130M189 130Q225 120 258 125" />
      <path fill="#ed8064" d="M84 122L99 123 94 149 87 142 79 146Z" />
      <path fill={paper} d="M60 54Q111 47 151 68Q188 47 240 53L266 122Q202 116 152 136Q100 116 37 122Z" />
      <path stroke="none" fill="#ede8da" d="M151 69Q159 65 166 63Q157 88 163 131L152 135 143 132Q152 93 145 66Z" />
      <path strokeWidth="1.8" d="M151 68L152 136" />
      <path fill="#f3edda" d="M244 121Q250 116 258 103L266 122Z" strokeWidth="1.8" />
      {/* Ruled paper */}
      <g stroke="#9ab6cd" strokeWidth="1.6">
        <path d="M70 68Q105 66 136 79M66 78Q105 75 135 88M63 88Q102 84 135 98M60 98Q98 94 135 107M56 108Q95 104 135 117" />
        <path d="M168 79Q195 66 227 67M169 88Q199 75 231 77M169 97Q200 84 235 86M170 107Q202 94 239 96M171 117Q201 104 242 106" />
      </g>
      <path d="M76 83Q94 82 112 86" stroke="#ffcf69" strokeWidth="6" />
      <path d="M76 82Q94 81 112 85M73 92Q84 91 92 93" stroke="#506384" />
      <path className="exam-tick" pathLength="1" d="M105 100l6 6 13-12" stroke="#e57658" strokeWidth="3.6" />
      <path className="exam-note" pathLength="1" opacity="0" stroke="#506384"
        d="M174 111L180 103Q180 116 189 101Q189 113 197 100Q198 106 205 102" />
      {/* Two voices */}
      <g transform="rotate(7 151 29)">
        <path d="M151 45C134 45 122 39 122 27C122 15 134 8 154 8C173 8 185 16 185 27Q185 39 171 43L173 54 159 45Z" fill="#a5d8c3" />
        <g transform="translate(154 27)"><VoiceWave /></g>
      </g>
      <g transform="rotate(-8 91 36)">
        <path d="M75 54Q52 50 52 34C52 20 67 12 90 12C114 12 128 21 128 34C128 47 114 55 91 56L72 66Z" fill="#ffcc68" />
        <path d="M62 29Q66 21 80 20" stroke="#fff2ba" strokeWidth="3.5" />
        <g className="exam-dots" fill={ink} stroke="none">
          {[76, 90, 104].map(x => <circle key={x} cx={x} cy="35" r="3.6" />)}
        </g>
      </g>
      <path className="exam-ask" d="M40 39l-9-3m10-8-6-8m17 0-2-8" stroke="#e37a58" strokeWidth="3.1" />
      <path className="exam-done" d="M277 44l10-6m-8 16 9 2" stroke="#e37a58" strokeWidth="3.1" />
      {/* A hexagonal pencil */}
      <g className="exam-pencil">
        <path className="exam-shadow" fill={ink} fillOpacity=".10" stroke="none" d="M173 115L232 63 247 74 197 114Z" />
        <g transform="translate(174 111) rotate(-42)">
          <path d="M0 0L23-9H119V9H23Z" fill="#fad7ac" />
          <path d="M0 0L8-3V3Z" fill={ink} />
          <path d="M23-9H117V9H23Q26 6 23 3Q26 0 23-3Q26-6 23-9Z" fill="#fbc35c" />
          <path d="M25 4H104V8H25Z" fill="#e0974d" stroke="none" />
          <path d="M25-3H104M25 3H104" stroke="#ae743b" strokeWidth="1.4" />
          <path d="M31-6H97" stroke="#fff1ae" strokeWidth="2.4" />
          <path d="M114-9H126Q132-9 132-3V3Q132 9 126 9H114Z" fill="#ed896d" />
          <path d="M104-9H116V9H104Z" fill="#cad8e0" strokeWidth="2" />
          <path d="M110-6V5" strokeWidth="1.4" />
        </g>
      </g>
    </g>
  )
}

function Headphones() {
  return (
    <g className="exam-headset">
      <ellipse cx="160" cy="136" rx="136" ry="9" fill={ink} fillOpacity=".11" stroke="none" />
      {/* Answer sheet */}
      <g transform="rotate(-9 97 87)">
        <rect x="37" y="35" width="124" height="101" rx="3" fill="#bddece" />
        <rect x="31" y="30" width="125" height="101" rx="3" fill={paper} />
        <path d="M43 41H77M43 49H63" strokeWidth="3.4" stroke="#738db4" />
        <path d="M42 57H144" strokeWidth="1.6" />
        <path d="M116 45H144M114 68H143M114 81H143M114 94H143M114 107H143M114 120H143" stroke="#a1bbcf" strokeWidth="1.6" />
        {[1, 3, 0, 2, 1].map((answer, row) => (
          <g key={row} transform={`translate(45 ${68 + row * 13})`} strokeWidth="1.45">
            <path d="M-1 0H3" />
            {[0, 1, 2, 3].map(col => (
              <ellipse key={col} cx={14 + col * 13} cy="0" rx="4.1" ry="3.4"
                fill={answer === col ? ink : 'none'} className={answer === col ? 'exam-answer' : undefined}
                style={answer === col ? { animationDelay: `${row * 0.74}s` } : undefined} />
            ))}
          </g>
        ))}
      </g>
      {/* Clock casing, feet and dial */}
      <g transform="translate(258 94)">
        <path d="M-24 25L-29 38Q-30 41-26 41H-21L-14 28M15 31L21 41H26Q30 41 28 36L23 26" fill="#d4944d" />
        <rect className="exam-button" x="-5" y="-45" width="13" height="12" rx="3" fill="#ed8768" />
        <path d="M-7-36H4A36 36 0 0 1 4 36H-7Z" fill="#e5a84f" />
        <circle cx="-5" r="36" fill="#ffcd67" />
        <circle cx="-5" r="29.5" fill={paper} strokeWidth="1.9" />
        <g transform="translate(-5 0)">
          {Array.from({ length: 12 }, (_, hour) =>
            <path key={hour} transform={`rotate(${hour * 30})`} d={hour % 3 ? 'M0-25v1.5' : 'M0-25v4'} strokeWidth={hour % 3 ? 1.6 : 2.4} />
          )}
          <path d="M-12-8L0 0 14-14" strokeWidth="3" />
          <path className="exam-hand" d="M0 0L8 17" stroke="#e07358" strokeWidth="2" />
          <circle r="2.6" fill={ink} stroke="none" />
        </g>
      </g>
      <g className="exam-listening" transform="translate(178 57)" opacity="0" stroke="#5678b4">
        <VoiceWave />
      </g>
      {/* Steel sliders and padded headband */}
      <path d="M99 82C87 43 113 18 150 15C193 11 229 45 221 103L211 101C217 49 188 22 151 24C116 26 101 52 110 82Z" fill="#cbd6df" />
      <path d="M95 61C89 30 118 10 148 8C184 5 216 26 224 68L207 73C200 42 181 26 150 28C123 29 110 46 111 61Z" fill="#5678b4" />
      <path d="M95 61C90 33 116 10 148 8C184 5 216 26 224 68L214 71C205 32 179 16 149 17C121 19 101 35 103 61Z" fill="#95b4e7" strokeWidth="1.9" />
      <path d="M107 34Q122 15 149 13M155 13L162 13.5" stroke="#e2ecff" strokeWidth="2.8" />
      <path d="M95 57L110 56 111 66 96 67ZM207 66L223 62 225 71 209 75Z" fill="#586780" />
      {/* Far ear cushion */}
      <g transform="translate(118 101) rotate(-17)">
        <rect x="-22" y="-23" width="36" height="46" rx="13" fill="#557ab8" />
        <rect x="-15" y="-29" width="38" height="58" rx="17" fill="#4a586d" />
        <ellipse cx="8" rx="17" ry="29" fill="#637387" />
        <ellipse cx="10" rx="9" ry="18" fill="#344359" />
        <path d="M16-13C10-15 7-7 7 0S10 15 16 13" strokeWidth="1.8" />
        <path d="M-9-20Q-6-24-1-24" stroke="#adbdd1" />
        <path d="M-23-9V7" stroke="#b8d7ff" />
      </g>
      {/* Near ear cup with hinged yoke */}
      <g transform="translate(194 111) rotate(21)">
        <rect x="-26" y="-32" width="43" height="64" rx="19" fill="#4b596e" />
        <path d="M-7-31C-24-26-24 25-7 31" strokeWidth="1.8" />
        <path d="M-21-15Q-20-20-17-22" stroke="#aabed1" />
        <rect x="-11" y="-26" width="38" height="52" rx="16" fill="#6489ca" />
        <ellipse cx="11" rx="18" ry="25" fill="#99b9ed" />
        <ellipse cx="12" rx="12" ry="18" fill="#789edb" strokeWidth="1.6" />
        <path d="M11-38Q11-43 15-43Q19-43 19-38L19-9Q23-6 23-2Q23 6 15 6Q7 6 7-2Q7-7 11-9Z" fill="#d3dfea" />
        <circle cx="15" cy="-2" r="3" fill="#ed8768" strokeWidth="1.5" />
        <path d="M-3-13Q1-21 6-21" stroke="#dfedff" strokeWidth="2.8" />
      </g>
      <path className="exam-sheet" d="M20 38l-8-4m16-4-6-8m17 4-1-9" stroke="#e47a5b" strokeWidth="3.1" />
      <path className="exam-start" d="M274 47l7-10m3 19 10-4" stroke="#e47a5b" strokeWidth="3.1" />
    </g>
  )
}

export default function ExamArtwork({ exam, ...props }) {
  return (
    <MotionSvg viewBox="0 0 320 158" fill="none" stroke={ink} strokeWidth="2.3"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      {exam === 'ielts' ? <Notebook /> : <Headphones />}
    </MotionSvg>
  )
}
