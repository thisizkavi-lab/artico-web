// Authored close workplace scene, shared cook and bench; only the visible
// hand-and-object action changes. No recorded video or external artwork.
import React from 'react'
import { VocabSvgCanvas } from './VocabVectorPrimitives'
import './vocabulary-kitchen-action.css'

const ink = '#34424b'
const skin = '#ca9479'
const lightSkin = '#e0ae90'
const outline = { stroke:ink, strokeLinecap:'round', strokeLinejoin:'round' }

function Cook() {
  return <g aria-hidden="true">
    <path d="M66 67q-8-10-4-23c3-16 15-24 29-23 16 1 27 9 29 23l-1 28-30 13Z" fill="#332e30"/>
    <path d="M80 55q2 16-1 23-6 3-14 10l20 21 26-22-11-9v-17Z" fill={skin} {...outline} strokeWidth="1.4"/>
    <path d="M79 44q4-11 15-11 15 0 19 12l3 13 4 5q1 3-5 4l-2 7q-10 11-20 5c-11-5-16-18-14-35Z"
      fill={lightSkin} {...outline} strokeWidth="1.4"/>
    <path d="M72 49q-1-25 21-24 15 3 20 14-9 2-18-5-7 12-22 17l-3 23-6-4c-1-11 2-16 8-21Z" fill="#332e30"/>
    <path d="M104 52q4-2 7 0m-6 6 4 1m-1 11q4 2 7-1" fill="none" stroke="#6f4d44" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="108" cy="57" r="1.1" fill={ink}/>
    <path d="M63 87q11-9 19-7l11 14 12-14c11 0 21 8 26 18l13 54H48l5-49c1-8 5-13 10-16Z"
      fill="#5a7e77" {...outline} strokeWidth="1.7"/>
    <path d="m74 87 7 25 29-2 3-25-5-5-7 22-15 2-8-23ZM79 109l32-2 15 46H62Z"
      fill="#ceb997" {...outline} strokeWidth="1.3"/>
    <path d="M80 124h18q5 10 0 14H76q-2-7 4-14Z" fill="#b59d7f" stroke="#9a806b" strokeWidth=".7"/>
    <path d="M111 89q12-2 20 8l30 7-2 13-30-5c-12-2-19-13-18-23Z" fill="#5a7e77" {...outline} strokeWidth="1.6"/>
    <path className="kc-cook-fixed" d="M140 107q7-1 14 2l6 5 18 13q4 4 0 7c-7 3-12-2-17-4-13-4-20-8-21-23Z"
      fill={skin} {...outline} strokeWidth="1.4"/>
  </g>
}

function Slice() {
  return <g className="kc-slice" data-kitchen-action="slice">
    <rect x="155" y="134" width="113" height="11" rx="4" fill="#ba8e68" {...outline} strokeWidth="1.6"/>
    <path d="M161 140h97" stroke="#976249" strokeWidth="1.2" strokeLinecap="round"/>
    <path d="M170 132q3-10 18-10h24q10 0 12 8l-5 4h-45Z" fill="#759059" {...outline} strokeWidth="1.4"/>
    <path d="M174 127q19-3 37 0m-37 3q22-2 37 0" fill="none" stroke="#b1b781" strokeWidth="1"/>
    <g fill="#dae1a9" stroke="#557650" strokeWidth="1.4">
      <ellipse cx="224" cy="129" rx="5.5" ry="4.8"/><ellipse cx="234" cy="132" rx="6" ry="3"/>
      <ellipse cx="246" cy="132" rx="6" ry="3"/><ellipse className="kc-new-slice" cx="256" cy="131" rx="5.5" ry="3"/>
    </g>
    <path d="M168 124q8-5 13-3l6 3-5 4-6 1-8-1Z" fill={skin} {...outline} strokeWidth="1.3"/>
    <g className="kc-forearm" data-human-motion="slice">
      <path d="M152 107q5-9 10-13l19-4 16 5c4 2 4 7 0 9l-15 1-13 11q-8 4-17-1Z"
        fill={lightSkin} {...outline} strokeWidth="1.4"/>
      <path d="M192 99h18l26 5c-1 9-7 12-13 14l-23-5-2-8h-6Z" fill="#dce1df" {...outline} strokeWidth="1.5"/>
      <path d="M183 97h17v7h-17q-4-3 0-7Z" fill="#574a43" {...outline} strokeWidth="1.2"/>
      <path d="M185 97q5-4 11 0v3h-11Z" fill={lightSkin} {...outline} strokeWidth=".85"/>
      <path d="M212 106l21 4" stroke="#fff9ea" strokeWidth=".9" strokeLinecap="round"/>
    </g>
  </g>
}

function Stir() {
  return <g className="kc-stir" data-kitchen-action="stir">
    <path d="M169 121h80l-7 13q-7 14-31 15-24-1-33-14Z" fill="#839d99" {...outline} strokeWidth="1.7"/>
    <ellipse cx="210" cy="121" rx="39.5" ry="9.5" fill="#bc865d" {...outline} strokeWidth="1.6"/>
    <path d="M176 128q14 7 33 7t35-6m-55 11q21 5 44 0" fill="none" stroke="#acc1b7" strokeWidth="1.2"/>
    <path className="kc-swirl" d="M191 122q19-7 35 0-21 7-27-1 12-3 19 0" fill="none" stroke="#e5c098" strokeWidth="1.45" strokeLinecap="round"/>
    <path d="M170 124q5-3 11-2l5 5-4 3q-9 2-14-2Z" fill={skin} {...outline} strokeWidth="1.2"/>
    <g className="kc-forearm" data-human-motion="stir">
      <path d="M151 109q4-4 12-5l27-13c4-2 9-2 14 0l6 4c2 1 2 5-1 7l-8 4-12-3-24 12q-9 7-15 2Z"
        fill={lightSkin} {...outline} strokeWidth="1.4"/>
      <path d="M207 92l-4 23" stroke="#705248" strokeWidth="4.1" strokeLinecap="round"/>
      <ellipse cx="201" cy="118" rx="6.8" ry="3.4" transform="rotate(-32 201 118)" fill="#ad835c" stroke="#684c3d" strokeWidth="1"/>
      <path d="M198 93q7-3 12 1l4 4q-2 3-4 3l-10-2Z" fill={lightSkin} {...outline} strokeWidth="1.1"/>
    </g>
  </g>
}

export default function VocabularyKitchenAction({ action }) {
  return <VocabSvgCanvas bg="#f1eee6">
    <path d="M0 116h304v51H0Z" fill="#ded7cb" />
    <path d="M22 126V29h143v95" fill="#e9e6da" stroke="#c4c6b8" strokeWidth="1.3"/>
    <path d="M32 35h123v59H32Zm60 1v58" fill="#d9e1d6" stroke="#c0c9bc" strokeWidth="1.1"/>
    <path d="M172 62h109m-87 0v19m39-19v19m42-19v19" fill="none" stroke="#b1aaa0" strokeWidth="1.3"/>
    <path d="M246 67q9-3 18 0v19q-9 7-18 0Z" fill="#ba9d81"/>
    <rect x="0" y="151" width="304" height="41" fill="#ae866c"/>
    <path d="M0 146q161-5 304 2v15H0Z" fill="#c19b7a" stroke="#836854" strokeWidth="1.5"/>
    <Cook/>
    <path d="M25 153h263" stroke="#8e6d56" strokeWidth="1" opacity=".55"/>
    {action==='stir' ? <Stir/> : <Slice/>}
  </VocabSvgCanvas>
}
