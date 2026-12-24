import MotionSvg from './MotionSvg'
import { Exams, Interview, Talk, Writing, Pen } from './landing/Miniatures'
import { LearnerHead, ink, skin, coat, paper, red } from './landing/People'

const gold = '#ffb527'
const green = '#258163'

function Research() {
  return (
    <>
      <path d="M39 179q124 4 268-2m-172 8 83-1" strokeWidth="2.5" />
      {/* Bound journals and a manuscript, with a lens over its scatter plot. */}
      <path d="M62 141q-20 3-12 28l6 8 136-1 1-35Z" fill={coat}/>
      <path d="M190 148H70q-13 11 0 22l121-1Z" fill={paper}/>
      <path d="m71 161 81-1m-44-6 83 1" stroke={ink} opacity=".45"/>
      <path d="M65 108q-18 2-11 25l5 8 105 1v-35Z" fill={green}/>
      <path d="M72 109q-6 16 1 31m7-32q-5 17 1 32" stroke={gold} strokeWidth="4"/>
      <g transform="rotate(-8 159 91)">
        <path d="M88 27 219 24l2 139-131 2Z" fill={gold}/>
        <path d="M95 20q57 2 133-1l1 137-131 1Z" fill={paper}/>
        <path d="M112 36h77m-77 9h55" stroke={coat} strokeWidth="5"/>
        <path d="M111 59h97m-97 7h78m-78 7h93m-93 7h53m-52 46 94-1m-94 8 66-1m-66 8 89-1"/>
        <path d="m114 114 2-24m-1 23 42 1m-38-6 9-10 9 3 12-6 5-9" stroke={red} strokeWidth="3"/>
        <path d="M201 31V19q2-12 10-5l1 23c0 10-8 10-8 4V24" strokeWidth="3" stroke={green}/>
      </g>
      <g className="ag-lens">
        <path fill={gold} d="m246 130 41 34-7 9-41-35Z"/>
        <path fill={red} d="m263 135 39 31q7 8-6 17-4 3-9-2l-37-33Z"/>
        <path stroke={paper} d="m266 142 26 21" />
        <circle cx="214" cy="104" r="46" fill={ink}/>
        <circle cx="213" cy="101" r="46" fill={gold}/>
        <circle cx="213" cy="101" r="38" fill="#eaf7fa"/>
        <path strokeWidth="3" d="m190 80 1 40h46"/>
        <path stroke={coat} d="M195 114q19-10 42-33" strokeWidth="3.4" />
        {[[198,105],[201,114],[209,108],[213,97],[219,102],[222,87],[229,92],[232,78]].map(([x,y]) =>
          <circle key={x} cx={x} cy={y} r="3" fill={red} stroke="none"/>)}
        <path d="M182 91q7-21 34-22m19 57 5-6" stroke={paper} strokeWidth="4"/>
      </g>
    </>
  )
}

function Business() {
  return (
    <>
      <path d="M38 179q128 4 274-2m-164 8 84-1" strokeWidth="2.5" />
      {/* Gold memo folio tucked behind the laptop for depth. */}
      <g transform="rotate(-7 132 76)">
        <path d="M84 36q42-2 86 1l4 88-88 2Z" fill={gold} />
        <path d="M90 29q40 1 82 0l3 86-84 1Z" fill={paper} />
        <path d="M102 45h44m-44 9h34" stroke={green} strokeWidth="3.4" />
      </g>
      {/* Warm desk mug on the left with gentle curling steam. */}
      <g className="ag-steam" strokeWidth="2.2" opacity=".7">
        <path d="M58 119q-5-8 2-15m12 13q-5-8 2-16" />
      </g>
      <path d="M49 144q-12 0-12 11t12 11" strokeWidth="3.2" />
      <path d="M48 131q18-3 36 0l-3 46q-15 3-30 0Z" fill={red} />
      <path d="M49 147q17 2 34 0l-1 13q-16 2-32 0Z" fill={paper} />
      <ellipse cx="66" cy="131" rx="18" ry="4.2" fill={ink} />
      {/* Open workplace laptop with composed message and sent check. */}
      <path d="M108 62q70-3 136 0l4 88-144 1Z" fill={ink} />
      <path d="M117 70q60-2 118 0l3 72-123 1Z" fill={paper} />
      <path d="M117 70q60-2 118 0l1 14-119 1Z" fill={coat} />
      <circle cx="127" cy="77" r="2.3" fill={paper} stroke="none" />
      <circle cx="135" cy="77" r="2.3" fill={gold} stroke="none" />
      <circle cx="143" cy="77" r="2.3" fill={red} stroke="none" />
      <path d="M128 97h48" stroke={green} strokeWidth="4.2" />
      <path d="M128 109h72m-72 9h58m-58 9h44" strokeWidth="2.4" />
      <circle cx="215" cy="124" r="11.5" fill={green} />
      <path className="ag-mail-check" pathLength="1" d="M209 124.5l4.2 4.2 8-8.5" stroke={paper} strokeWidth="3" />
      <path d="M96 151q82-2 162-1l11 22q-92 5-184 0Z" fill={paper} />
      <path d="M116 159h120m-114 6h108" strokeWidth="2" opacity=".6" />
      <path d="M85 172q92 5 184 0v6q-92 5-184 0Z" fill={coat} />
      {/* Upright correspondence envelope on the right. */}
      <g transform="rotate(6 282 146)">
        <path d="M258 115l50 1-1 58-50-1Z" fill={gold} />
        <path d="M253 111l50 1-1 57-50-1Z" fill={paper} />
        <path d="M254 112l24 21 24-20" strokeWidth="2.4" />
        <circle cx="278" cy="134" r="6" fill={coat} />
      </g>
      {/* Animated sent-message arc and origami paper plane. */}
      <path className="ag-trail" pathLength="1" d="M204 89q32-34 64-44" stroke={red} strokeWidth="2.8" />
      <g className="ag-send">
        <path d="M267 43l51-20-16 40-16-12Z" fill={red} />
        <path d="M267 43l51-20-32 28-2 13-6-15Z" fill={paper} />
        <path d="M286 51l10 7-12 6Z" fill={ink} />
      </g>
    </>
  )
}

function Reader() {
  return (
    <>
      <path d="M42 179q115 7 260 0m-185 8h79" strokeWidth="2.4"/>
      <path d="M61 178q3-46 36-65 25-11 62 0 33 16 31 65Z" fill={coat}/>
      <g transform="translate(125 15) scale(1.1)">
        <g className="ag-reader" stroke="none"><LearnerHead tilt={12}/></g>
      </g>
      <path d="M99 103q21 15 50 8l-3 18-38 1Z" fill={red}/>
      <path d="M105 112q23 8 36 4" stroke="#ffac77" />
      <path d="M76 169q8-18 17-27m7-11 5 24" stroke="#8cacf1"/>
      {/* An open hardcover, seen from the reader's opposite side. */}
      <path d="M142 99q40-7 69 15 29-25 68-23l-6 67-62 17-53-12Z" fill={paper}/>
      <path d="M151 104q38-3 59 14 23-18 62-22" strokeWidth="1.6"/>
      <path d="M136 105q40 0 70 14l11-1q37-21 69-21l-11 70q-26 0-57 14l-11 1-58-11Z" fill={green}/>
      <path d="m206 119 1 62 11-1-1-62Z" fill="#125046"/>
      <path d="m233 122 33-10m-34 19 23-8m-101-4 39 11m-31-2 21 6" stroke="#ffdb78" strokeWidth="3.5"/>
      <path d="M254 103v25l6-8 6 3 1-24Z" fill={red}/>
      <path d="M122 158c11-14 29-15 40-11q12 6-3 8 8 3 0 8l-6 5q-8 7-24 5" fill={skin}/>
      <path d="M84 156q18-3 42-1l7 22q-30 7-55 1" fill={coat}/>
      <path d="M117 157q5 12 4 20" stroke="#a4c9ff" strokeWidth="4"/>
      <g className="ag-flight" strokeWidth="3.2">
        <path d="M190 81q15-19 26-6 4-20 24-24-19 10-21 29-10-8-29 1Z" fill={red} stroke={red}/>
        <path d="M233 44q10-13 22-8 8-14 23-13-13 4-22 19-8-7-23 2Z" fill={ink}/>
        <path d="M247 76q9-8 16-3 7-10 18-10"/>
      </g>
    </>
  )
}

function Idea() {
  return (
    <>
      <path d="M54 177q43 3 239-2m-171 9 75 1" strokeWidth="2.4"/>
      <path d="M134 56C77 26 17 69 42 108q7 13 26 17l-9 26 32-22q27 0 47-14" fill={coat}/>
      <path d="m62 78 47-2m-47 13 29-1m-27 12 38-1" stroke={paper} strokeWidth="5"/>
      <path d="M224 100q19-34 70-12c38 21 23 61-5 64l8 18-28-17q-18 1-41-4Z" fill={red}/>
      {[255,272,289].map((x,i) => <circle key={x} cx={x} cy={118-i} r="4.8" fill={paper} stroke="none"/>)}
      <g className="ag-light">
        <path d="M159 144c-1-30-32-31-32-67 0-68 109-70 109 0 0 34-32 42-33 67Z" fill={ink}/>
        <path d="M155 141c0-31-32-32-32-66 0-68 109-70 109 0 0 34-32 42-33 66Z" fill={gold}/>
        <path d="M136 70q3-23 28-29m-29 40 4 9" stroke={paper} strokeWidth="7"/>
        <path d="M167 141q-6-39-9-51c-4-19 23-19 18 0s-23-5 0-2q25 5 21-8-10-13-14 8l-1 54" strokeWidth="4"/>
        <path d="M153 139h48l-4 22-13 12h-14l-13-11Z" fill={ink}/>
        <path d="m158 144 39 1-1 13-37 1Z" fill={paper}/>
        <path d="m159 152 37-2m-35 15 31-1" strokeWidth="3"/>
      </g>
      <g stroke={red} strokeWidth="5" className="ag-rays">
        <path d="m117 39-17-13m34-1-7-12m50 1-1-10m39 18 9-15m14 31 19-13m-13 37 24-5"/>
      </g>
    </>
  )
}

const scenes = {
  tests: <><Exams/><Pen/></>,
  interviews: <Interview/>,
  presentations: <Talk/>,
  academic: <Research/>,
  business: <Business/>,
  writing: <><Writing/><Pen/></>,
  reading: <Reader/>,
  ideas: <Idea/>,
}

export default function ApplicationArtwork({ name }) {
  // Leave room for the end of the moving pencil and the lightbulb rays.
  const viewBox = name === 'writing' || name === 'tests' ? '12 -4 350 211' : '15 -8 325 215'
  return (
    <MotionSvg className="ag-scene" aria-hidden="true" focusable="false" viewBox={viewBox}
      fill="none" stroke={ink} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
      {scenes[name]}
    </MotionSvg>
  )
}
