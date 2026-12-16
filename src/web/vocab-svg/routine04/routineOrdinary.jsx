import React from 'react'
import { CrescentMoon,VocabSvgCanvas } from '../VocabVectorPrimitives'

const line='#4b4a56',hair='#53404d',skin='#d89974',teal='#538982',brown='#9d785e'
const ink={stroke:line,strokeWidth:2.2,strokeLinecap:'round',strokeLinejoin:'round'}
function Profile({x,y,scale=1}){
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M-16-8Q-11-26 11-18Q24-14 22 0L28 9l-7 2Q21 25 8 28Q-7 30-16 17Z" fill={skin} {...ink}/>
    <path d="M-16 7Q-29-14-11-23Q7-33 23-13L21-7Q12-8 2-16Q-5-3-16 7Z" fill={hair} {...ink}/>
    <path d="M12 2q3 2 7 0m-6 16q4 2 7 0" fill="none" stroke={line} strokeWidth="1.5" strokeLinecap="round"/>
  </g>
}
function Arm({d,x,y,color=teal,width=10}){
  return <g><path d={d} fill="none" stroke={line} strokeWidth={width+4} strokeLinecap="round"/>
    <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round"/>
    <ellipse cx={x} cy={y} rx="5.3" ry="5" fill={skin} stroke={line} strokeWidth="1.4"/>
  </g>
}

export function BuyGroceries(){
  return <VocabSvgCanvas bg="#efe5ca">
    <path d="M0 40h304M0 73h304M0 107h304M245 0v128" stroke="#f8f0db" strokeWidth="2"/>
    <path d="M0 136h304v56H0Z" fill="#b09273"/>
    <path d="M13 136H286M18 140H286" stroke={brown} strokeWidth="1.7"/>
    <path d="M66 125Q95 86 99 126" fill="none" {...ink}/>
    <path d="M53 89l-9 46h85l-7-46Z" fill="#c19969" {...ink}/>
    <path d="M58 92l-5 33m63-32 4 32" fill="none" stroke="#aa7b4e" strokeWidth="1.8"/>
    <path d="M65 89L59 53q8-13 20-4l10 41" fill="#e5ad68" {...ink}/>
    <path d="M66 61l9-5m-7 14 10-4" stroke="#a9714e" strokeWidth="2"/>
    <path d="M91 86q-13-20-1-24q7 2 9 9q2-14 12-17q17 4 3 28z" fill="#7c9c73" {...ink}/>
    <path d="M102 91l3-27 16-5 11 11-3 21Z" fill="#9db1ae" {...ink}/>
    <path d="M205 138l-26-7 4-40 36 11-2 34Z" fill="#5c6872" {...ink}/>
    <path d="M188 95l23 7-1 13-23-6Z" fill="#b1d0ad"/>
    <path d="M191 114l14 4m-15 1 13 4m-14 1 12 4" stroke="#dcd4b2" strokeWidth="1.8"/>
    <path d="M304 72Q268 61 249 70" fill="none" stroke="#537f73" strokeWidth="29"/>
    <path d="M259 70Q229 67 219 83" fill="none" stroke={line} strokeWidth="13" strokeLinecap="round"/>
    <path d="M258 70Q229 67 219 83" fill="none" stroke={skin} strokeWidth="9" strokeLinecap="round"/>
    <path d="M194 73l29 5-2 16-30-5Z" fill="#b27b72" {...ink}/>
    <path d="M199 84l9 1" stroke="#f4dec2" strokeWidth="2" strokeLinecap="round"/>
    <path d="M221 79l-3 5" stroke={skin} strokeWidth="4.2" strokeLinecap="round"/>
    <path d="M206 93q5 0 6 4m-7-1q3 0 3 2" stroke="#f4ead1" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
  </VocabSvgCanvas>
}

export function WashDishes(){
  return <VocabSvgCanvas bg="#e0e8d7">
    <path d="M0 26h304M0 55h304M0 84h304M0 113h304M38 0v113M194 0v113M271 0v113" fill="none" stroke="#f6f0dc" strokeWidth="1.7"/>
    <path d="M66 150q-1-40 11-56 15-19 40-14q23 7 28 31l5 48Z" fill={teal} {...ink}/>
    <Profile x={103} y={57} scale={.87}/>
    <path d="M0 146h304v46H0Z" fill="#b49b7c"/>
    <path d="M115 143H270L255 175H128Z" fill="#8daba8" {...ink}/>
    <path d="M129 146H258L249 165H140Z" fill="#adcbc2" />
    <path d="M225 137v-51q0-18-18-18t-19 18v11" fill="none" stroke="#667d7e" strokeWidth="7"/>
    <path d="M187 106v19" fill="none" stroke="#a7c8c4" strokeWidth="3" strokeDasharray="3 4" strokeLinecap="round" />
    <ellipse cx="173" cy="133" rx="37" ry="12" transform="rotate(18 173 133)" fill="#f4e5c7" {...ink}/>
    <ellipse cx="173" cy="133" rx="26" ry="7" transform="rotate(18 173 133)" fill="none" stroke="#aab2a2" strokeWidth="1.8"/>
    <Arm d="M113 108Q127 144 143 134" x={143} y={134}/>
    <Arm d="M129 95Q145 100 165 123" x={165} y={123}/>
    <path d="M162 118l18 4-3 6-16-3Z" fill="#c3a864" {...ink}/>
    <path d="M160 130q3-5 9-2t11 1q5-1 8 3" fill="none" stroke="#f8f2dc" strokeWidth="2.2"/>
  </VocabSvgCanvas>
}

export function DoLaundry(){
  return <VocabSvgCanvas bg="#e2e5d1">
    <path d="M0 149h304v43H0Z" fill="#c7af8e"/>
    <path d="M21 15h83v106H21z" fill="#f0ead6" stroke="#c6bc9c" strokeWidth="2"/>
    <path d="M22 64h81M65 15v107" stroke="#e3d6b5" strokeWidth="2"/>
    <path d="M141 48h127v118H141Z" fill="#c4c8b4" {...ink}/>
    <path d="M146 55h118v35H146Z" fill="#ebe8d5" />
    <rect x="155" y="64" width="29" height="10" rx="2.5" fill="#a4b2a7"/>
    <circle cx="251" cy="70" r="8" fill="#819991" {...ink}/>
    <circle cx="202" cy="122" r="32" fill="#6f8c8a" {...ink}/>
    <circle cx="202" cy="122" r="26" fill="#455458"/>
    <path d="M176 106l-16 7-2 25 18 9" fill="#a4bab4" {...ink}/>
    <path d="M152 112l23-8 16 14 11 8-8 17-25-1-9-10 6-10-12 1z" fill="#c98175" {...ink}/>
    <path d="M69 163l9-26 63 7-5 23-34 11H60Z" fill="#6e7980" {...ink}/>
    <path d="M70 135Q75 95 99 88l19 6q24 7 34 40l-26 20Z" fill={teal} {...ink}/>
    <Profile x={108} y={78} scale={.94}/>
    <Arm d="M117 109Q131 140 156 121" x={156} y={121}/>
    <path d="M30 134l55 0-4 38H36Z" fill="#b38c60" {...ink}/>
    <path d="M38 140l6 25m11-25 2 25m9-25-2 25m10-25-4 25" stroke="#e2bf8a" strokeWidth="2"/>
    <path d="M39 130l13-7 21 6-4 7H42Z" fill="#ad7e75" {...ink}/>
  </VocabSvgCanvas>
}

export function TakingTrash(){
  return <VocabSvgCanvas bg="#dde4cf">
    <path d="M0 144h304v48H0Z" fill="#b8aa91"/>
    <path d="M0 143h304" stroke="#958576" strokeWidth="2"/>
    <rect x="21" y="28" width="68" height="116" rx="3" fill="#9c7c65" {...ink}/>
    <path d="M28 37h53v107H28Z" fill="#5d5b5e" {...ink}/>
    <path d="M28 37l22 12v94H28Z" fill="#b9926d" {...ink}/>
    <path d="M111 167l11-59 36 5-2 19-19 36h-13l7-34-8 33Z" fill="#626d77" {...ink}/>
    <path d="M117 167h13l5 6h-19zm25 0h13l5 6h-21z" fill="#805e55" {...ink}/>
    <path d="M118 68q16-5 28-1l17 19-10 42-38-9Z" fill={teal} {...ink}/>
    <Profile x={142} y={52} scale={.85}/>
    <path d="M224 107h56l-7 58h-42Z" fill="#7e9582" {...ink}/>
    <path d="M230 91h45v14h-45Z" fill="#738c7c" {...ink}/>
    <path d="M244 91v-6h17v6" fill="none" {...ink}/>
    <path d="M233 123l4 31m15-33v35m15-35-4 32" stroke="#9db09a" strokeWidth="2"/>
    <path d="M199 102l-4 8q-31 18-26 32 1 13 24 13 31-1 25-17-3-13-15-26l3-10Z" fill="#5e5c60" {...ink}/>
    <path d="M189 103l11 8 9-8m-6 11q5 7 8 13" fill="none" stroke="#b9a698" strokeWidth="2" strokeLinecap="round"/>
    <Arm d="M153 83Q169 113 198 101" x={198} y={101}/>
  </VocabSvgCanvas>
}

export function GoToBed(){
  return <VocabSvgCanvas bg="#394559">
    <rect x="22" y="27" width="72" height="58" rx="4" fill="#30394d" stroke="#858d91" strokeWidth="2.5"/>
    <CrescentMoon cx={57} cy={52} r={14} />
    <path d="M0 152h304v40H0Z" fill="#676566"/>
    <path d="M122 143h129v18H122Z" fill="#b38c6e" {...ink}/>
    <path d="M123 97v65m130-39v39" stroke="#8f765f" strokeWidth="9" strokeLinecap="round"/>
    <path d="M126 119h123v26H126Z" fill="#efe4c9" {...ink}/>
    <path d="M127 110q13-10 35 4l-1 13h-34Z" fill="#ebdcbe" {...ink}/>
    <path d="M171 157q-11-11-10-19l-1-14 37 1-8 33 16 10-11 4-18-10-1-21-4 25-16 1Z" fill="#777d91" {...ink}/>
    <path d="M155 98q-5-24 11-30 26-4 35 27l3 36-46-4Z" fill="#94a5a8" {...ink}/>
    <Profile x={178} y={56} scale={.81}/>
    <path d="M176 116q23-17 48-4 12 8 27 13v21q-27-3-46-16l-20-5Z" fill="#748f9d" {...ink}/>
    <path d="M192 118q30 0 48 14" fill="none" stroke="#adc1bd" strokeWidth="2.2"/>
    <Arm d="M188 88Q199 86 211 112" x={211} y={112} color="#94a5a8" width={8}/>
    <path d="M268 83h13l10 23h-33z" fill="#e5be83" {...ink}/>
    <path d="M275 107v19m-12 1h24" stroke="#a88a69" strokeWidth="4" strokeLinecap="round"/>
  </VocabSvgCanvas>
}
