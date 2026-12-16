import React from 'react'
import { VocabSvgCanvas } from '../VocabVectorPrimitives'

const ink='#473943', skin='#e8a97e', blush='#c67e65', hair='#4c3542'
const tile='#d5e7d5', cloth='#548e86', pale='#fbefce'
const outline={stroke:ink,strokeWidth:2.2,strokeLinecap:'round',strokeLinejoin:'round'}
const strand={fill:'none',stroke:'#715163',strokeWidth:1.8,strokeLinecap:'round'}

function Vanity({children}) {
  return <VocabSvgCanvas bg={tile}>
    <path d="M0 35h304M0 72h304M0 109h304M0 146h304M32 0v146M272 0v146" stroke="#eef3df" strokeWidth="2"/>
    <rect x="53" y="16" width="198" height="141" rx="37" fill="#a8c3b5" stroke="#7c8e80" strokeWidth="3"/>
    <rect x="60" y="23" width="184" height="127" rx="31" fill="#e9ebd4"/>
    <path d="M181 24H212L131 150H108Z M218 27L231 34L155 150H139Z" fill="#f8f3d9" opacity=".65"/>
    <path d="M0 166H304V192H0Z" fill="#bc9473"/><path d="M0 166H304" stroke="#e7bd89" strokeWidth="5"/>
    <path d="M241 155h14v11h-14zM244 144h8v12h-8z" fill="#8d6a56"/>
    {children}
  </VocabSvgCanvas>
}

function Person({short=false,teeth=false}) {
  return <>
    <path d="M90 170Q94 146 125 145L133 131H153L162 146Q192 149 199 170V192H90Z" fill={cloth} {...outline}/>
    {!short&&<path d="M114 76Q123 55 156 64Q176 70 179 100L178 134Q183 152 197 164Q172 171 153 157L117 148Q101 110 114 76Z" fill={hair} {...outline}/>}
    <path d="M123 85Q125 65 150 72Q169 75 171 92L173 109Q172 129 153 140Q139 145 122 130L114 117Q111 106 116 102L121 103Z" fill={skin} {...outline}/>
    <path d="M118 111Q115 116 123 119M120 126Q129 136 142 139" fill="none" stroke={blush} strokeWidth="2" strokeLinecap="round"/>
    <path d="M112 103Q100 83 119 66Q136 48 162 62Q173 68 176 88Q160 81 154 75Q140 94 118 98Z" fill={hair} {...outline}/>
    <path d="M114 88Q124 69 142 67M121 91Q139 81 143 75" {...strand}/>
    <path d="M134 98q4-4 9-1m11-3q5-3 9 1" fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round"/>
    <path d="M154 102l4 9-5 2" stroke={blush} strokeWidth="1.8" fill="none" strokeLinecap="round"/>
    {teeth?<path d="M144 120Q153 118 165 119Q163 127 155 128Q148 126 144 120Z" fill="#fff3dd" stroke={ink} strokeWidth="1.75"/>:<path d="M148 121q6 3 12-2" stroke="#905a57" strokeWidth="2" fill="none" strokeLinecap="round"/>}
    {!short&&<path d="M125 80Q123 103 131 124Q136 144 129 158Q106 154 111 131L104 109Q104 86 125 80Z" fill={hair} {...outline}/>}
    {!short&&<path d="M116 91q-6 17 2 32t2 28M169 83q-5 28 3 47t13 27" {...strand}/>}
  </>
}

function Reach({x,y,side='right'}) {
  const start=side==='right'?198:96
  const elbow=side==='right'?x+27:x-27
  return <g>
    <path d={`M${start} 176Q${elbow} 158 ${elbow} 146T${x} ${y}`} fill="none" stroke={ink} strokeWidth="14" strokeLinecap="round"/>
    <path d={`M${start} 176Q${elbow} 158 ${elbow} 146T${x} ${y}`} fill="none" stroke={skin} strokeWidth="10" strokeLinecap="round"/>
    <path d={`M${start} 176L${side==='right'?start+5:start-5} 171`} stroke={cloth} strokeWidth="16" strokeLinecap="round"/>
    <ellipse cx={x} cy={y} rx="6" ry="6.5" fill={skin} stroke={ink} strokeWidth="1.8"/>
  </g>
}

export function BrushHair() {
  return <Vanity><Person/>
    <Reach x={207} y={142}/>
    <path d="M187 115L205 143" stroke={ink} strokeWidth="9" strokeLinecap="round"/>
    <path d="M187 115L205 143" stroke="#af744f" strokeWidth="5" strokeLinecap="round"/>
    <path d="M177 103l-9 2m11 3-9 3m12 1-11 4m13 0-11 5" stroke={pale} strokeWidth="2.1" strokeLinecap="round"/>
    <path d="M184 99L193 115Q190 124 183 121L173 105Q173 100 184 99Z" fill="#b76d52" {...outline}/>
    <path d="M204 137l4 7" stroke={skin} strokeWidth="3.6" strokeLinecap="round"/>
  </Vanity>
}

export function BrushTeeth() {
  return <Vanity><Person short teeth/>
    <Reach x={210} y={127}/>
    <path d="M149 124L221 129" stroke={ink} strokeWidth="7.5" strokeLinecap="round"/>
    <path d="M149 124L221 129" stroke="#4d8f89" strokeWidth="4.6" strokeLinecap="round"/>
    <path d="M149 122v-5m4 5v-5m4 5v-6m4 6v-5" stroke="#faf2d7" strokeWidth="2" strokeLinecap="round"/>
    <path d="M207 124l6 5" stroke={skin} strokeWidth="4" strokeLinecap="round"/>
    <circle cx="155" cy="114" r="2.5" fill="#fff8e5"/><circle cx="165" cy="117" r="2" fill="#fff8e5"/>
  </Vanity>
}

export function PutOnMakeup() {
  return <Vanity><Person/>
    <circle cx="161" cy="111" r="8" fill="#d4857f" opacity=".57"/>
    <path d="M211 159q0-7 13-7t13 7v7h-26z" fill="#80596c" {...outline}/>
    <ellipse cx="224" cy="159" rx="9" ry="4" fill="#d4857f"/>
    <Reach x={188} y={133}/>
    <path d="M170 114L192 137" stroke={ink} strokeWidth="7" strokeLinecap="round"/>
    <path d="M170 114L192 137" stroke="#b98863" strokeWidth="4" strokeLinecap="round"/>
    <path d="M171 118Q165 117 160 111Q159 107 163 107Q171 107 175 114Z" fill="#a86872" {...outline}/>
    <path d="M186 130l4 5" stroke={skin} strokeWidth="4" strokeLinecap="round"/>
  </Vanity>
}

export function Shave() {
  return <Vanity><Person short/>
    <path d="M122 115Q128 111 134 113Q139 111 143 118Q147 125 154 124Q163 121 169 116Q169 126 159 134Q145 142 133 135Q123 131 122 115Z" fill="#ffefd4" stroke="#d8bc9f" strokeWidth="1.3"/>
    <path d="M158 125L168 118L166 126L157 133Z" fill={skin}/>
    <Reach x={199} y={148}/>
    <path d="M170 127l33 26" stroke={ink} strokeWidth="8" strokeLinecap="round"/>
    <path d="M170 127l33 26" stroke="#4c8782" strokeWidth="4.8" strokeLinecap="round"/>
    <path d="M162 133l-5-5 15-14 5 5z" fill="#8fb2ad" {...outline}/>
    <path d="M160 129l13-13" stroke="#f9efd3" strokeWidth="1.6"/>
    <path d="M197 145l5 5" stroke={skin} strokeWidth="4" strokeLinecap="round"/>
  </Vanity>
}
