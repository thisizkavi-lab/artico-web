import './miniatures.css'

const ink = '#223633'
const indigo = '#325abd'
const red = '#e65a36'
const gold = '#efba50'
const paper = '#fcfaf5'
const sage = '#789984'

function Sparrow() {
  return (
    <g className="am-sparrow">
      <g className="am-feet" strokeWidth="1.6">
        <path d="M249 65l-4 11-6 1m6-1 3 2m13-13-1 12-6 1m6-1 3 2" />
      </g>
      <path fill={indigo} d="M270 56q13-1 31-9l-2 5-12 6 13-2q-10 6-26 10" />
      <g className="am-bird-body">
        <path fill={gold} d="M230 41q-4 12 4 22 9 13 27 7 11-3 22-14-21-2-27-19-15-17-26 4Z"/>
        <path fill={paper} stroke="none" d="M239 64q8 12 27 2l-11-6-17-10 5 10Z"/>
        <g className="am-head">
          <path fill={ink} d="M232 47c-5-17 20-23 25-9l4 9q-9-5-17 6l-6 3 4-9Z"/>
          <path fill={paper} stroke="none" d="M232 44c0-7 12-9 17-1l-10 7Z"/>
          <circle fill={ink} cx="237" cy="42" r="1.45"/>
          <path fill={ink} d="M230 43l-10 2 10 2Z"/>
        </g>
        <g className="am-wing">
          <path d="M250 50q7-8 21 0l17 8q-20 7-34 1-5-3-4-9Z" fill={indigo}/>
          <path d="M256 52q8 5 19 5m-12-6 10 4" stroke={paper} strokeWidth="1.4"/>
          <path d="m254 59 4 4m1-2 3 3"/>
        </g>
      </g>
    </g>
  )
}

// Keep the baselines in the same place as the sound becomes a word, then a sentence.
function Foundation() {
  return (
    <>
      <g strokeWidth="1.3" stroke={indigo} opacity=".45">
        <path d="M36 151q52-2 164-2l120-1m-237 6 84-1"/>
        <path className="am-guide" strokeDasharray="5 6" d="M46 85q77-4 254-2M41 116l267-3"/>
      </g>
      <g className="am-letters" strokeWidth="6">
        <path className="am-a" stroke={indigo} pathLength="1" d="M55 140Q66 108 80 79q6 28 16 59M59 120q21-5 37-6"/>
        <path className="am-b" stroke={red} pathLength="1" d="M122 81q-3 28-2 58m-4-56c50-21 49 21 9 24 48-7 37 32-5 32"/>
        <path className="am-c" stroke={ink} pathLength="1" d="M220 92c-4-29-45-7-42 28 2 28 29 21 41 4"/>
        <path className="am-d" stroke={indigo} pathLength="1" d="M243 83q2 19-1 54m-5-55c53-12 66 53 2 55"/>
      </g>
      <path className="am-underline" stroke={red} pathLength="1" strokeWidth="2.6" d="M108 159q19-7 52-2-2 0-18 5"/>
      <g className="am-sound" strokeWidth="4.5">
        <path d="M124 72q-23 44-36 70m106-71-36 70"/>
        <path stroke={red} d="M143 74q-19 79-10 55 9-29 20-18c9 14-17 36-24 24"/>
        <path d="M200 94q7 5 0 13m6-20q14 13 0 26m7-33q21 19 2 41" stroke={indigo} strokeWidth="2.6"/>
      </g>
      <g className="am-sentence" strokeWidth="3.6">
        <path className="am-word" pathLength="1" stroke={indigo} d="M100 95Q74 177 93 130c7-17 19-10 12 2q-8 13-15 5 13 3 24-16-8 34 11 2l-4 17q12-26 15-17l7 2c-14 8-8 25 5 5q-1-19-10-1m17-34q-17 62 4 41M116 110l1-2"/>
        <path className="am-article" pathLength="1" d="M41 142q14-31 26-45 2 12 1 43m-20-10 25-4"/>
        <path className="am-can" pathLength="1" d="M182 124q-1-9-11 1c-8 10-3 22 14 6 8-19 17-5 12-9-9-4-19 27-1 11l6-11q-9 32 11 0l-4 16q17-30 14-10-4 14 6 8"/>
        <path className="am-fly" pathLength="1" d="M240 131q19-14 23-28c-1-15-17 9-20 46q-3 27 7 6c4-6-4-25-8-26q20-3 24-5m11-30q-27 66 0 28-2 32 15-1-8 46-22 41c-8-5 7-15 26-24m8-2v1"/>
      </g>
      <Sparrow/>
      <path className="am-song" d="M212 32l-9-6m5 14-15-2m18 10-10 5" stroke={red} strokeWidth="2.4"/>
    </>
  )
}

function Pen() {
  return (
    <g className="am-pen">
      <g transform="translate(214 136) rotate(-43)">
        <path fill={gold} d="M4-2 23-8l2 14-22-5Z"/>
        <path fill={ink} d="M11-4 0 0l11 2-2-2Z"/>
        <path fill={indigo} d="M22-8 113-7 114 6 21 6l3-3-3-4 3-4Z"/>
        <path d="M30-4h71" stroke={paper} strokeWidth="1.3"/>
        <path d="M24 3q24-1 88 0" strokeWidth="2.2"/>
        <path fill={red} d="M110-7q17-2 15 1 3 11-3 12h-11Z"/>
        <path fill={paper} d="M106-8h9V7h-8Z"/>
        <path d="M110-5v9m2-10v10" strokeWidth="1.4"/>
      </g>
    </g>
  )
}

function Exams() {
  return (
    <g className="am-exams">
      <path d="M60 154q60 14 142 12m-82 5h107m-64 4q31 3 90-2" stroke={sage} strokeWidth="2.5"/>
      <g transform="translate(52 48) rotate(-11)">
        <path fill={sage} d="M-5 5 113 3l1 126q-69 4-119 0Z"/>
        <path fill={paper} d="M0 0q33 1 110-1l2 124-111 2Z"/>
        <path d="M16 16v15m14-15H24v15h9m-9-8h6m10-8-2 16h8m5-16 13 1m-7 1v14m24-13c-12-9-17 5-7 5 12 0 6 14-6 6" stroke={indigo} strokeWidth="3"/>
        <path d="m13 41 70-1m-71 8h35m-31 47v11h47m-42-8 10-11 13 1 17-18" strokeWidth="1.5"/>
        <path d="M21 71v-9m8 11V56m9 16v-7m8 7V60" stroke={red} strokeWidth="4"/>
        <path d="m53 73 3-4 2 6"/>
      </g>
      <g transform="translate(144 31) rotate(7)">
        <path d="M3 6q78 0 117-2l1 133L2 140Z" fill={gold}/>
        <path d="M-1 0q43 2 118 0v134l-116 1Z" fill={paper}/>
        <path d="M17 18h15m-8 0-1 17m20-17c-8 1-10 18-1 18s10-19 0-18m28 0H58l-1 17h11M58 26h9m10-8-1 17m22-14c-9-11-16 5-12 12q5 5 12-2" strokeWidth="3.4"/>
        <path d="M16 46q35-2 85 1" stroke={indigo} strokeWidth="3.6"/>
        <path d="m17 55 37 1m9 1h38m-85 6 51 1"/>
        {[80,94,108].map((y,i) => (
          <g key={y} transform={'translate(20 '+y+')'} strokeWidth="1.55">
            <path d="m-3 1 10-1M16 1q34-1 68 0" stroke={sage} opacity=".45"/>
            {[20,40,60,80].map((x,j) => (
              <ellipse key={x} cx={x} cy="0" rx="4.8" ry="4.2" fill={j === [2,0,1][i] ? ink : paper}/>
            ))}
          </g>
        ))}
      </g>
      <path stroke={red} strokeWidth="3.5" className="am-mark" pathLength="1" d="M210 126l5 7q10-15 20-22"/>
      <path d="M262 43l6-14m2 19 16-9m-10 17 14-1" stroke={red} strokeWidth="2.5"/>
    </g>
  )
}

function Writing() {
  return (
    <g className="am-writing" transform="rotate(-5 180 105)">
      <path d="M53 55q57-13 121 2 47-16 119-4l-3 118q-68-11-116 2-74-17-119-6Z" fill={indigo}/>
      <path d="M59 51q72-13 116 2 57-15 111-5l-2 116q-71-6-108 3-61-13-114-5Z" fill={paper}/>
      <path d="M63 41q68-12 110 8 45-19 108-10l-2 117q-60-8-104 11-62-21-109-12Z" fill={paper}/>
      <path d="M174 51q-2 52 1 116m-5-107 1 52m8 14-1 32" strokeWidth="1.2"/>
      <path d="M139 148v32l8-5 5 6 1-30" fill={red}/>
      <path d="M83 63q26-6 43 1m-44 13q31-4 70 5m-70 7q31-4 70 5m-70 7q28-4 60 3m-60 10q23-5 59 4m-59 7q29-1 37 2M196 66q31-8 62-5m-62 18q37-9 62-6" strokeWidth="1.3"/>
      <path d="M83 61q19-2 32 2" strokeWidth="5" stroke={indigo}/>
      <g stroke={indigo} strokeWidth="2.6">
        <path className="am-first-line" pathLength="1" d="M197 93q8-13 8-5l-3 6 8-7q-2 7 6 0 0 7 6-1l3 4q8-6 8-2l3-3 5 5 12-4"/>
        <path className="am-next-line" pathLength="1" d="M199 108q10-15 9-5t8-2q-4 7 8 1 4 0 2 3l5-4"/>
        <path className="am-last-line" pathLength="1" d="M197 124q11-14 10-3l5-6q2 8 7 1l9 2 15-5"/>
      </g>
      <path d="M86 46q-1-24 7-22 7 0 6 26c1 12-9 10-9 1l1-14" stroke={red} strokeWidth="2.6"/>
    </g>
  )
}

function Chair({ color, mirror }) {
  return (
    <g transform={mirror ? 'translate(360 0) scale(-1 1)' : undefined}>
      <path d="M60 170q33 2 97-1" strokeWidth="2.2"/>
      <path d="M80 118q-5 26-10 50m58-49 8 48m-36-51-4 40m38-39 12 39" strokeWidth="3"/>
      <path fill={color} d="M57 75q-4-14 9-18l25-1c25 5 7 52 45 53q11 0 10 11-26 10-66 7c-19-2-17-32-23-52Z"/>
      <path fill={paper} d="M59 64q36-13 39 32 3 17 18 18l21-2q-27 8-62 3-14-29-16-51Z"/>
      <path d="M68 108Q63 88 61 76m39 37q11-9 35-5l7 3m-60 10q25 3 54-3"/>
      <path fill={gold} d="M72 90q31 2 47 3l1 4q-24-2-47-1Z"/>
      <path d="M114 98v17m-36-18 4 15"/>
    </g>
  )
}

function Interview() {
  return (
    <g className="am-interview">
      <Chair color={gold}/>
      <Chair color={indigo} mirror/>
      <path d="m147 170 51 1m-65 5q76-2 104 1" stroke={sage}/>
      <path fill={paper} d="M148 112q28-2 62 0l-2 4-58 1Z"/>
      <path d="m180 116-1 41m-20 4 21-4 18 4" strokeWidth="3"/>
      <path d="M178 102q2-30-12-38m13 29q-1-15 11-18" />
      <path fill={sage} d="M177 81q0-17-18-19 2 15 18 19m5 2q20-1 20-16-17 1-20 16m-5-14q-7-15 4-23 6 15-4 23Z"/>
      <path fill={red} d="M167 94q12 2 23 0l-4 17-15-1Z"/>
      <path className="am-question" stroke={indigo} strokeWidth="3" d="m120 60 14-6m-18-4 10-10m-20 3 6-14"/>
      <path className="am-answer" stroke={red} strokeWidth="3" d="m238 60-16-5m20-5-11-10m21 3-7-14"/>
      <path d="M74 138v-6q3-8 17-5l3 10" strokeWidth="3.5"/>
      <path fill={ink} d="M53 140q34-4 61-4l3 34-62 4Z"/>
      <path d="M56 145q17 15 56-2m-46 15v11" stroke={paper} strokeWidth="1.4"/>
      <path d="M81 149h6v6h-6Z" fill={gold}/>
    </g>
  )
}

function Talk() {
  return (
    <g className="am-talk">
      <path d="M91 137l-14 31m181-43 7 38m-85-36 2 37" strokeWidth="3"/>
      <path d="M80 29q96 2 188-3l1 110-190 1Z" fill={paper}/>
      <path d="M71 25q110-2 206-2v8L72 33Zm1 109 204-3 1 7-204 3Z" fill={ink}/>
      <path d="M103 52q29-2 63-1" strokeWidth="6" stroke={indigo}/>
      <path d="m102 63 36-1m-35 6 56-1m-56 6h21m-21 33-1 11q51 0 102-2m13 0 23-1"/>
      <g className="am-bars" strokeWidth="1.6">
        <path fill={sage} d="m123 116-1-21 19-2v22Z"/>
        <path fill={gold} d="m154 115-2-31 23-1-1 32Z"/>
        <path fill={indigo} d="m189 115-1-44 20-1v44Z"/>
      </g>
      <path className="am-trend" pathLength="1" strokeWidth="3" stroke={red} d="M132 86q61-15 95-44m-16 1 17-2-3 17"/>
      <path fill={sage} d="M40 177q2-29 26-32l21 2q16 4 19 30Z"/>
      <path fill={paper} d="M60 143q17-6 28-2l3 7q-13 11-33 1Z"/>
      <path fill={ink} d="M67 146c-13-2-15-15-11-24-6-6 9-20 17-15 6-6 21 0 19 9 8 4-1 29-13 31Z"/>
      <path d="M60 123q1-9 10-11m14 1 5 5" stroke={paper} strokeWidth="1.4"/>
      <path fill={gold} d="M125 180q3-22 26-25l26-1q25 8 25 25Z"/>
      <path fill={ink} d="M134 164q7-8 8-24c2-28 38-27 40-1 1 13 2 18 10 24q-24 17-58 1Z"/>
      <path d="M147 148q0-14 5-17m22 9q1 13 7 18" strokeWidth="1.3" stroke={paper}/>
      <path fill={indigo} d="M224 175q4-29 33-32l27-2q27 10 28 34Z"/>
      <path fill={ink} d="M252 140q-11-11-6-22c-4-5 0-11 8-12 1-12 16-5 17-10 4 6 14-1 16 6 16 0-5 47-8 44Z"/>
      <path d="M251 120q5-8 13-9m5-3 11-2m-24 49 22 14 9-15" strokeWidth="1.6" stroke={paper}/>
      <path fill={paper} d="M257 138l25 4-1 15-12 5-14-11Z"/>
      <path d="M34 178q144 6 281-2" strokeWidth="2.6"/>
    </g>
  )
}

function Application() {
  return (
    <>
      <Exams/>
      <Writing/>
      <Pen/>
      <Interview/>
      <Talk/>
    </>
  )
}

export default function Miniatures({ name }) {
  return (
    <svg aria-hidden="true" className={name === 'application' ? 'am-miniature am-work' : 'am-miniature'} viewBox="0 0 360 205" fill="none" stroke={ink}
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {name === 'foundation' ? <Foundation/> : <Application/>}
    </svg>
  )
}

// The Application directory presents these scenes separately, not as a montage.
export { Exams, Interview, Talk, Writing, Pen }
