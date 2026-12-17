// Original Artico atlas plates. All coordinates are authored together with the
// hotspot data in vocabularyBodyAtlas.js; paths are not downloaded illustrations.
export const BODY_WIDTH = 620
export const BODY_HEIGHT = 760

export function BodyPalette({ prefix }) {
  return <defs>
    <linearGradient id={prefix + '-skin'} x1="0" y1=".2" x2="1" y2=".75" gradientUnits="objectBoundingBox">
      <stop stopColor="#dbaa88"/><stop offset=".53" stopColor="#cb9374"/><stop offset="1" stopColor="#ae6c53"/>
    </linearGradient>
    <linearGradient id={prefix + '-face'} x1="0" y1="0" x2="1" y2=".6">
      <stop stopColor="#e1b18e"/><stop offset=".68" stopColor="#d29a77"/><stop offset="1" stopColor="#bd7b62"/>
    </linearGradient>
    <linearGradient id={prefix + '-shirt'} x1="0" y1="0" x2="1" y2=".55">
      <stop stopColor="#7eab9f"/><stop offset=".5" stopColor="#5c9288"/><stop offset="1" stopColor="#3f766d"/>
    </linearGradient>
    <linearGradient id={prefix + '-shorts'} x1="0" y1="0" x2="1" y2=".6">
      <stop stopColor="#8a98a5"/><stop offset=".5" stopColor="#647888"/><stop offset="1" stopColor="#4e6375"/>
    </linearGradient>
    <radialGradient id={prefix + '-iris'}>
      <stop offset=".35" stopColor="#6e4938"/><stop offset=".62" stopColor="#8e6753"/>
      <stop offset=".86" stopColor="#967963"/><stop offset="1" stopColor="#624839"/>
    </radialGradient>
  </defs>
}

const shade = (prefix, key) => 'url(#' + prefix + '-' + key + ')'
function BodySilhouette({ prefix }) {
  const skin = shade(prefix, 'skin'), face = shade(prefix, 'face')
  const shirt = shade(prefix, 'shirt'), shorts = shade(prefix, 'shorts')
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="310" cy="713" rx="106" ry="10" className="vba-ground"/>
      {/* Front view, natural standing posture: shoulders to waist, pelvis to knee,
          knee to ankle, wrist to fingertip; feet rotated slightly out. */}
      <g fill={skin} stroke="#784b42" strokeWidth="1.7">
        <path d="M260 474c-4 29-3 54-4 78-4 31-2 59-1 81l-2 42c0 9-5 14-14 20l-17 8c-9 5-7 10 0 12 7 2 17 1 28 0l25-3c9-1 14-6 14-14l-3-24 1-40c3-26 7-49 7-76l4-39 4-45Z"/>
        <path d="M319 474l2 42c1 15 4 28 6 41l4 78 1 43-2 20c0 9 6 13 13 14l29 3c10 1 24 3 30-2 3-3 2-6-3-9l-22-11c-8-5-12-11-12-18l-2-43c3-35 4-59 0-78-2-22 0-50-4-80Z"/>
      </g>
      <g stroke="#975b4c" opacity=".7" strokeWidth="1.25">
        <path d="M268 516q8-5 18-1m-19 12q10 5 18-1m52-11q9-4 17 1m-15 11q9 5 16-2"/>
        <path d="M273 545c-5 36-7 79-6 110m81-103c4 37 5 73 4 103"/>
        <path d="M255 674q6 9 13 8m7-8q5 4 9 1m52 0q6 7 11 3m11-4 5-6"/>
        <path d="M225 702q6 4 6 12m1-16q7 6 7 14m0-18q6 5 8 17m1-21q8 4 10 20m109-20q-8 6-9 20m16-17q-8 5-8 17m16-13q-6 6-6 14m13-9q-4 6-4 11"/>
      </g>
      <g fill={skin} stroke="#784b42" strokeWidth="1.7">
        <path d="M236 193c-9 15-14 38-17 65l-9 36c-3 14-9 29-12 46l-8 48-5 13c-7 6-12 15-13 28l-1 15c0 4 4 5 7 1l4-14-1 21c0 5 5 6 7 0l6-25-3 24c0 5 5 6 7 0l8-28-3 18c0 5 5 5 7 1l8-24 2-20 6-43 12-38 8-45 10-37Z"/>
        <path d="M384 193c9 15 14 37 18 65l9 36c3 14 9 29 12 46l8 48 5 13c7 6 12 15 13 28l1 15c0 4-4 5-7 1l-4-14 1 21c0 5-5 6-7 0l-6-25 3 24c0 5-5 6-7 0l-8-28 3 18c0 5-5 5-7 1l-8-24-2-20-6-43-12-38-8-45-10-37Z"/>
        <path d="M291 133l-2 22c-1 7-7 11-14 14l8 21 53 2 8-22c-9-5-13-10-13-15l-2-22Z"/>
      </g>
      <g stroke="#95594b" strokeWidth="1.15" opacity=".75">
        <path d="M211 300q6 4 12 2m-23 80q7 3 12 1m-22 24q6 3 9 11m210-117q6 3 11-2m-20 85q7 1 13-2m18 26q-6 3-8 10"/>
        <path d="M295 153q12 13 29 0m-21 17q7 5 13 0"/>
      </g>
      <path d="M264 337q44 8 91 0c12 31 12 56 11 84l-2 67q-22 8-48 2l-7-83-9 83q-25 7-47-2l-1-65c0-33 1-57 12-86Z"
        fill={shorts} stroke="#415769" strokeWidth="2"/>
      <path d="M263 356q49 8 94 0m-48 3v48m-42-38q7 14 15 18m68-18q-7 15-16 19m-74 88q18 5 36 0m24 0q18 5 40 0"
        stroke="#b7c4cd" strokeWidth="1.5" opacity=".55"/>
      <path d="M273 165c-17 7-33 8-43 20-10 14-14 27-17 46l34 9 9-15 1 35c1 26 5 42 3 60l-1 25q50 12 102-1l-1-22c-2-18 2-36 3-62l1-35 9 15 34-9c-3-19-7-32-17-46-10-12-26-13-42-20-8 14-20 22-37 22-16 0-28-8-38-22Z"
        fill={shirt} stroke="#355e5b" strokeWidth="2"/>
      <path d="M279 167q14 29 31 26 20 1 33-26m-123 59 27 7m126 0 27-7m-136 112q43 8 88 0"
        stroke="#bad3c7" strokeWidth="1.45" opacity=".68"/>
      <path d="M256 224c3-11 1-20-3-30m111 30c-3-11-1-20 3-30m-96 46q30 11 68 0m-65 50q39-9 69 2m-72 24 17 4m33 0 23-7"
        stroke="#325e59" strokeWidth="1.5" opacity=".3"/>
      <path d="M273 90c-9-7-18-3-16 7l5 16c2 5 8 6 12 6m72-29c8-7 17-3 16 7l-5 16c-2 5-8 6-12 6"
        fill={skin} stroke="#784b42" strokeWidth="1.6"/>
      <path d="M269 78c2-22 18-36 41-37 23 0 40 13 42 37l-2 31c-2 24-18 43-40 45-21-2-38-21-40-45Z"
        fill={face} stroke="#784b42" strokeWidth="1.6"/>
      <path d="M268 90c-5-14-6-29 0-43 8-18 26-25 43-23 20 1 33 8 42 22 7 12 8 29-1 47l-7-14-5-18c-16-1-29-8-41-16-6 12-20 18-25 29l-5 16Z"
        fill="#31353c" stroke="#30323b" strokeWidth="1.8"/>
      <path d="M272 58q12-21 29-23m4-4q26 2 40 23m-62-1q9-2 15-14" stroke="#65616a" strokeWidth="1.15" opacity=".75"/>
      <path d="M279 91q9-5 20-1m22 0q10-4 21 1" stroke="#50392f" strokeWidth="2.2"/>
      <path d="M278 101q9-7 20-1-8 6-19 1Zm44-1q11-4 19 1-9 5-19-1Z" fill="#eee2ce" stroke="#76483b" strokeWidth=".85"/>
      <g fill="#463632"><circle cx="289" cy="101" r="2.7"/><circle cx="332" cy="101" r="2.7"/></g>
      <path d="M308 102q-3 13-5 17 6 4 13 1m-17 11q11-5 22-1m-18 8q7 2 14-1m-54-40q5 0 5 12m91-12q-5 0-5 12"
        stroke="#8c5046" strokeWidth="1.4"/>
      <path d="M299 131q12 2 22-1" stroke="#6b4546" strokeWidth="1.4"/>
      <path d="M284 111q5-2 10 0m32 0q5-2 10 0" stroke="#d18a76" strokeWidth="2.6" opacity=".66"/>
    </g>
  )
}

function EyePlate({ prefix }) {
  const face = shade(prefix, 'face')
  return <g strokeLinecap="round" strokeLinejoin="round">
    <path d="M111 382c18 120 80 152 201 157 111 4 192-50 205-153 11-87-74-158-192-164-119-6-230 65-214 160Z"
      fill={face} stroke="#8f5a4c" strokeWidth="1.8"/>
    <path d="M149 314q130-111 316-29-158-55-301 40Z" fill="#634237"/>
    <path d="M137 391c44-28 100-91 176-91 76 1 137 46 166 94-42 38-104 54-172 55-68-1-121-15-170-58Z"
      fill="#fff5e7" stroke="#8c4d43" strokeWidth="2.3"/>
    <path d="M144 390q92-118 209-84 76 19 126 88M154 402q153 100 319-5"
      fill="none" stroke="#5c3d3a" strokeWidth="4"/>
    <circle cx="310" cy="373" r="61" fill={shade(prefix, 'iris')} stroke="#594139" strokeWidth="2.4"/>
    <g stroke="#785a47" opacity=".7" strokeWidth="1.5">
      {Array.from({ length: 36 }, (_, index) => <path key={index} d={'M310 322l' + (index % 2 ? '3 14' : '-1 11')}
        transform={'rotate(' + index * 10 + ' 310 373)'}/>)}
    </g>
    <circle cx="310" cy="373" r="24" fill="#29282d"/>
    <path d="M288 348q3-22 22-19" fill="none" stroke="#fff8e9" strokeWidth="6" opacity=".78"/>
    <path d="M175 356q-14-11-19-25m49 4q-11-15-12-26m43 12-5-22m36 15 0-20m80 18 5-19m29 27 8-19m23 30 13-20m12 35 18-19m6 35 21-15"
      fill="none" stroke="#513d3b" strokeWidth="3.8"/>
    <path d="M179 333q137-94 281 13m-256 102q108 39 213-2" fill="none" stroke="#965d52" strokeWidth="2.3" opacity=".72"/>
    <path d="M142 394q7 4 11 13l13 1m289-9 14-4" fill="none" stroke="#cc8b7e" strokeWidth="5"/>
  </g>
}

function MouthPlate({ prefix }) {
  return <g strokeLinecap="round" strokeLinejoin="round">
    <path d="M124 357q27-113 195-115 162 9 181 101c20 104-76 196-185 188-108 7-203-76-191-174Z"
      fill={shade(prefix,'face')} stroke="#925d50" strokeWidth="1.8"/>
    <path d="M168 388c47-21 83-66 132-55l15 5c46-23 106 28 144 49-45 27-81 44-144 46-66 0-106-18-147-45Z"
      fill="#a86161" stroke="#773f46" strokeWidth="2.2"/>
    <path d="M174 390q58-28 141-32 67 0 138 31-61 58-142 61-66 0-137-60Z" fill="#65383f"/>
    <path d="M195 384q106-44 225-5l-13 14q-46 13-93 11-53 0-98-13Z" fill="#fbf0da" stroke="#c0a591" strokeWidth="1.5"/>
    <path d="M233 374l1 22m26-29 1 34m26-38 1 39m26-41v44m29-43-1 42m26-37-3 33m24-26-2 23" fill="none" stroke="#c7ae99" strokeWidth="1.6"/>
    <path d="M175 391q62 43 139 45 67-1 136-47-51 87-133 89-79-1-142-87Z"
      fill="#ba7573" stroke="#924d53" strokeWidth="1.8"/>
    <path d="M258 451q61 21 116-1" fill="none" stroke="#d6968d" strokeWidth="2.3" opacity=".75"/>
  </g>
}

function HandPlate({ prefix }) {
  return <g strokeLinecap="round" strokeLinejoin="round">
    <path d="M268 663c-1-61 9-99-18-142-9-15-24-39-36-56l-49-78c-7-10-5-20 3-26 6-6 17-6 25 2l54 57-9-117-5-45c-3-15 2-27 14-28 12-2 20 8 22 26l14 109-1-162c0-16 8-24 21-24 12 0 18 11 18 25l-1 153 13-119c2-17 9-24 21-22 11 2 16 10 15 26l-8 120 17-76c3-14 11-20 22-17 11 4 14 13 11 27l-20 97c-4 23-1 66-13 106-8 28-25 43-29 68l-4 66Z"
      fill={shade(prefix,'skin')} stroke="#824f43" strokeWidth="3"/>
    <g fill="none" stroke="#a36757" strokeWidth="2.4" opacity=".82">
      <path d="M249 423q29 32 40 68m81-92q-47-30-103-7m114 25q-41-30-101-7m-5 86q42-39 82-37m-87 146q44 11 83-1"/>
      <path d="M249 284l18-1m-14 27 17-1m20-52 22 1m-22 27 21 0m30-9 18 2m-21 23 19 3m23 23 18 5m-23 16 18 5"/>
    </g>
    <path d="M244 249q7-8 16-2m31-44q12-10 24-2m22 38q10-8 21-3m26 50q11-3 20 3m-236 87q10-15 20-9"
      fill="none" stroke="#e8b89d" strokeWidth="3" opacity=".88"/>
  </g>
}

function FootPlate({ prefix }) {
  return <g strokeLinecap="round" strokeLinejoin="round">
    <path d="M183 239q37 10 72-4l-1 71c1 29 13 48 34 64 22 16 33 28 51 36l71 27c14 4 38 5 48 12 12 8 9 23-1 28-21 11-43 5-66 0l-17-3c-43 7-74 8-101 3-54-12-89-7-113-4-27 3-45-3-49-22-4-22 14-56 33-87 19-32 33-70 39-121Z"
      fill={shade(prefix,'skin')} stroke="#835247" strokeWidth="2.8"/>
    <path d="M212 294q13 40 8 56m-42-33c8 17 27 33 43 25m-36 53c27 8 37 14 58 27m64-8q33 4 67 36m-213 10q44-7 82-6m147-26q2 20 17 39m1-31q3 17 14 33m0-29q3 17 12 28m2-25q3 13 9 22"
      fill="none" stroke="#9d6656" strokeWidth="2.3" opacity=".86"/>
    <path d="M449 449q6 1 8 7m-24-9q5 2 7 7m-18-12q4 1 6 7m-19-11q4 1 6 7m-22-13q4 1 6 8" fill="none" stroke="#e9bfa6" strokeWidth="2.8"/>
    <path d="M184 243q40 10 71-5" fill="none" stroke="#a66d5e" strokeWidth="2.2"/>
  </g>
}

export default function VocabularyBodyFigure({ prefix, plate }) {
  return plate === 'eye' ? <EyePlate prefix={prefix}/>
    : plate === 'mouth' ? <MouthPlate prefix={prefix}/>
      : plate === 'hand' ? <HandPlate prefix={prefix}/>
        : plate === 'foot' ? <FootPlate prefix={prefix}/>
          : <BodySilhouette prefix={prefix}/>
}
